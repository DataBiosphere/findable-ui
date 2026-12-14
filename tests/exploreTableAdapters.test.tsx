import { jest } from "@jest/globals";
import {
  getExpandedRowModel,
  getGroupedRowModel,
  type InitialTableState,
  type Table,
  type TableOptions,
} from "@tanstack/react-table";
import { render, renderHook } from "@testing-library/react";
import type { ReactNode } from "react";
import {
  EVENT_NAME,
  EVENT_PARAM,
  SORT_DIRECTION,
} from "../src/common/analytics/entities";
import type { ExploreState } from "../src/providers/exploreState";
import { ExploreActionKind } from "../src/providers/exploreState";

interface Row {
  id: string;
  name: string;
}

const ENTITY_LIST_TYPE = "datasets";
const OTHER_ENTITY_LIST_TYPE = "files";
const LIST_ITEMS: Row[] = [
  { id: "1", name: "a" },
  { id: "2", name: "b" },
];
const OTHER_SORTING = [{ desc: true, id: "size" }];
const SORTING = [{ desc: false, id: "name" }];

const exploreDispatch = jest.fn();
const track = jest.fn();
let exploreState: ExploreState;
let initialState: InitialTableState;
let tableOptions: Partial<TableOptions<Row>>;

/**
 * Creates explore state on the datasets tab, filtered to the name "a".
 * @param state - Explore state to change.
 * @returns Explore state.
 */
function createExploreState(state: Partial<ExploreState> = {}): ExploreState {
  return {
    entityPageState: {
      [ENTITY_LIST_TYPE]: {
        columnVisibility: {},
        grouping: [],
        rowSelection: {},
        sorting: SORTING,
      },
      [OTHER_ENTITY_LIST_TYPE]: {
        columnVisibility: { size: false },
        grouping: [],
        rowSelection: {},
        sorting: OTHER_SORTING,
      },
    },
    filterState: [{ categoryKey: "name", value: ["a"] }],
    listItems: LIST_ITEMS,
    paginationState: { currentPage: 1, pageSize: 25, rows: 2 },
    rowPreview: undefined,
    tabValue: ENTITY_LIST_TYPE,
    ...state,
  } as unknown as ExploreState;
}

jest.unstable_mockModule("../src/common/analytics/analytics", () => ({
  track,
}));
jest.unstable_mockModule("../src/hooks/useConfig", () => ({
  useConfig: jest.fn(() => ({
    entityConfig: {
      getId: (row: Row): string => row.id,
      list: {
        columns: [
          { componentConfig: {}, header: "Name", id: "name", width: "auto" },
        ],
      },
    },
  })),
}));
jest.unstable_mockModule("../src/hooks/useExploreState", () => ({
  useExploreState: jest.fn(() => ({ exploreDispatch, exploreState })),
}));
jest.unstable_mockModule("../src/components/TableCreator/options/hook", () => ({
  useTableOptions: jest.fn(() => ({ initialState, ...tableOptions })),
}));

const { useAdapter: useStateAdapter } =
  await import("../src/views/ExploreView/entityList/table/state/adapter/useAdapter");
const { useAdapter: useClientAdapter } =
  await import("../src/views/ExploreView/entityList/table/strategies/CSFetchCSFilter/adapter/useAdapter");
const { useAdapter: useServerAdapter } =
  await import("../src/views/ExploreView/entityList/table/strategies/SSFetchSSFilter/adapter/useAdapter");
const { CSFetchCSFilter } =
  await import("../src/views/ExploreView/entityList/table/strategies/CSFetchCSFilter/csFetchCSFilter");
const { SSFetchCSFilter } =
  await import("../src/views/ExploreView/entityList/table/strategies/SSFetchCSFilter/ssFetchCSFilter");
const { SSFetchSSFilter } =
  await import("../src/views/ExploreView/entityList/table/strategies/SSFetchSSFilter/ssFetchSSFilter");

/**
 * Returns the payloads of the ProcessExploreResponse actions dispatched so far.
 * @returns Payloads.
 */
function getExploreResponses(): unknown[] {
  return exploreDispatch.mock.calls
    .map(([action]) => action as { payload: unknown; type: string })
    .filter(({ type }) => type === ExploreActionKind.ProcessExploreResponse)
    .map(({ payload }) => payload);
}

beforeEach(() => {
  exploreDispatch.mockClear();
  track.mockClear();
  exploreState = createExploreState();
  initialState = {};
  tableOptions = {};
});

describe("explore state table adapter", () => {
  it("supplies the explore state's rows, page count and table state for the current tab", () => {
    const { result } = renderHook(() => useStateAdapter<Row>(ENTITY_LIST_TYPE));
    const { adapter } = result.current;

    expect(adapter.data).toBe(LIST_ITEMS);
    expect(adapter.pageCount).toBe(2);
    expect(adapter.state).toEqual({
      columnVisibility: {},
      grouping: [],
      pagination: { pageIndex: 0, pageSize: 25 },
      rowPreview: undefined,
      rowSelection: {},
      sorting: SORTING,
    });
  });

  it("supplies no rows while the explore state is on another tab", () => {
    const { result } = renderHook(() =>
      useStateAdapter<Row>(OTHER_ENTITY_LIST_TYPE),
    );

    expect(result.current.adapter.data).toEqual([]);
  });

  it("supplies the page's entity list's table state while the explore state is on another tab", () => {
    exploreState = createExploreState({
      entityPageState: {
        ...exploreState.entityPageState,
        [ENTITY_LIST_TYPE]: {
          ...exploreState.entityPageState[ENTITY_LIST_TYPE],
          grouping: ["name"],
        },
      },
    });

    const { result } = renderHook(() =>
      useStateAdapter<Row>(OTHER_ENTITY_LIST_TYPE),
    );

    expect(result.current.adapter.state).toMatchObject({
      columnVisibility: { size: false },
      grouping: [],
      sorting: OTHER_SORTING,
    });
  });

  it("sends a sorting change to the explore state and tracks it", () => {
    const { result } = renderHook(() => useStateAdapter<Row>(ENTITY_LIST_TYPE));
    const sorting = [{ desc: true, id: "name" }];

    result.current.adapter.onSortingChange?.(sorting);

    expect(exploreDispatch).toHaveBeenCalledWith({
      payload: sorting,
      type: ExploreActionKind.UpdateSorting,
    });
    expect(track).toHaveBeenCalledWith(EVENT_NAME.ENTITY_TABLE_SORTED, {
      [EVENT_PARAM.ENTITY_NAME]: ENTITY_LIST_TYPE,
      [EVENT_PARAM.COLUMN_NAME]: "name",
      [EVENT_PARAM.SORT_DIRECTION]: SORT_DIRECTION.ASC,
    });
  });

  it("applies an updater to the explore state's sorting", () => {
    const { result } = renderHook(() => useStateAdapter<Row>(ENTITY_LIST_TYPE));

    result.current.adapter.onSortingChange?.(() => []);

    expect(exploreDispatch).toHaveBeenCalledWith({
      payload: [],
      type: ExploreActionKind.UpdateSorting,
    });
  });

  it("sends row selection and row preview changes to the explore state", () => {
    exploreState = createExploreState({ rowPreview: { "1": true } });
    const { result } = renderHook(() => useStateAdapter<Row>(ENTITY_LIST_TYPE));

    result.current.adapter.onRowSelectionChange?.({ "1": true });
    result.current.adapter.onRowPreviewChange?.((rowPreview) => ({
      ...rowPreview,
      "2": true,
    }));

    expect(exploreDispatch).toHaveBeenCalledWith({
      payload: { "1": true },
      type: ExploreActionKind.UpdateRowSelection,
    });
    expect(exploreDispatch).toHaveBeenCalledWith({
      payload: { "1": true, "2": true },
      type: ExploreActionKind.UpdateRowPreview,
    });
  });

  it("keys the table's rows by the entity's id, not the row index", () => {
    const { result } = renderHook(() =>
      useServerAdapter<Row>(ENTITY_LIST_TYPE),
    );

    expect(
      result.current.table.getCoreRowModel().rows.map(({ id }) => id),
    ).toEqual(["1", "2"]);
  });
});

describe("client-side filter table adapter", () => {
  it("takes its column filters from the explore state's filters", () => {
    const { result } = renderHook(() =>
      useClientAdapter<Row>(ENTITY_LIST_TYPE),
    );

    expect(result.current.table.getState().columnFilters).toEqual([
      { id: "name", value: ["a"] },
    ]);
  });

  it("sends the explore state its rows, filtered row count and filter categories", () => {
    renderHook(() => useClientAdapter<Row>(ENTITY_LIST_TYPE));

    expect(getExploreResponses().at(-1)).toMatchObject({
      listItems: LIST_ITEMS,
      loading: false,
      paginationResponse: { pageSize: 1, rows: 1 },
      selectCategories: [expect.objectContaining({ key: "name" })],
    });
  });

  it("counts only the rows that aren't group rows", () => {
    exploreState = createExploreState({
      entityPageState: {
        [ENTITY_LIST_TYPE]: {
          columnVisibility: {},
          grouping: ["name"],
          rowSelection: {},
          sorting: SORTING,
        },
      },
      filterState: [],
    } as unknown as Partial<ExploreState>);
    initialState = { expanded: true };
    tableOptions = {
      getExpandedRowModel: getExpandedRowModel(),
      getGroupedRowModel: getGroupedRowModel(),
    };

    renderHook(() => useClientAdapter<Row>(ENTITY_LIST_TYPE));

    expect(getExploreResponses().at(-1)).toMatchObject({
      paginationResponse: { pageSize: 2, rows: 2 },
    });
  });

  it("sends nothing when the explore state is on another tab", () => {
    renderHook(() => useClientAdapter<Row>(OTHER_ENTITY_LIST_TYPE));

    expect(getExploreResponses()).toEqual([]);
  });

  it("sends nothing when the explore state has no rows", () => {
    exploreState = createExploreState({ listItems: [] });

    renderHook(() => useClientAdapter<Row>(ENTITY_LIST_TYPE));

    expect(getExploreResponses()).toEqual([]);
  });
});

describe("table adapters while the explore state is on another tab", () => {
  it("builds no rows from the previous entity's rows in a client-side filter table", () => {
    const { result } = renderHook(() =>
      useClientAdapter<Row>(OTHER_ENTITY_LIST_TYPE),
    );

    expect(result.current.table.getRowModel().rows).toHaveLength(0);
  });

  it("builds no rows from the previous entity's rows in a server-side filter table", () => {
    const { result } = renderHook(() =>
      useServerAdapter<Row>(OTHER_ENTITY_LIST_TYPE),
    );

    expect(result.current.table.getRowModel().rows).toHaveLength(0);
  });
});

describe("server-side filter table adapter", () => {
  it("never sends the explore state an explore response", () => {
    renderHook(() => useServerAdapter<Row>(ENTITY_LIST_TYPE));

    expect(getExploreResponses()).toEqual([]);
  });
});

describe("table strategies", () => {
  it.each([
    ["CSFetchCSFilter", CSFetchCSFilter, true],
    ["SSFetchCSFilter", SSFetchCSFilter, true],
    ["SSFetchSSFilter", SSFetchSSFilter, false],
  ])(
    "%s renders its children with its table",
    (_name, Strategy, filtersOnClient) => {
      const tables: Table<Row>[] = [];

      render(
        <Strategy entityListType={ENTITY_LIST_TYPE}>
          {({ table }): ReactNode => {
            tables.push(table as Table<Row>);
            return null;
          }}
        </Strategy>,
      );

      expect(tables.at(-1)?.options.manualSorting).toBe(!filtersOnClient);
    },
  );
});

describe("table strategy remounted with a new key", () => {
  it("creates the table with the new entity's initial state", () => {
    const tables: Table<Row>[] = [];
    const children = ({ table }: { table: Table<Row> }): ReactNode => {
      tables.push(table);
      return null;
    };
    initialState = { expanded: {} };

    const { rerender } = render(
      <CSFetchCSFilter<Row> entityListType={ENTITY_LIST_TYPE} key="datasets">
        {children}
      </CSFetchCSFilter>,
    );
    initialState = { expanded: true };
    rerender(
      <CSFetchCSFilter<Row> entityListType={ENTITY_LIST_TYPE} key="datasets">
        {children}
      </CSFetchCSFilter>,
    );
    const unkeyed = tables.at(-1);
    rerender(
      <CSFetchCSFilter<Row> entityListType={ENTITY_LIST_TYPE} key="files">
        {children}
      </CSFetchCSFilter>,
    );

    expect(unkeyed?.initialState.expanded).toEqual({});
    expect(tables.at(-1)?.initialState.expanded).toBe(true);
  });
});
