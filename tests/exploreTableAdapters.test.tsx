import { jest } from "@jest/globals";
import {
  getExpandedRowModel,
  getGroupedRowModel,
  type InitialTableState,
  type Table,
  type TableOptions,
} from "@tanstack/react-table";
import { act, renderHook } from "@testing-library/react";
import {
  EVENT_NAME,
  EVENT_PARAM,
  SORT_DIRECTION,
} from "../src/common/analytics/entities";
import { handleResetVisibilityState } from "../src/components/Table/components/TableFeatures/ColumnVisibility/utils";
import { VIRTUALIZATION_SCROLL_ELEMENT } from "../src/components/Table/features/Virtualization/constants";
import type { EntityConfig } from "../src/config/entities";
import type { ExploreMode } from "../src/hooks/useExploreMode/types";
import { EXPLORE_MODE } from "../src/hooks/useExploreMode/types";
import type { ExploreState } from "../src/providers/exploreState";
import { ExploreActionKind } from "../src/providers/exploreState";
import { mockCssSupports } from "./utils/cssSupports";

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
const EXPANDED = { "name:a": true };
const OTHER_SORTING = [{ desc: true, id: "size" }];
const SORTING = [{ desc: false, id: "name" }];

const exploreDispatch = jest.fn();
const track = jest.fn();
let exploreMode: ExploreMode;
let exploreState: ExploreState;
// The first entity's initial state and table options.
let initialState: InitialTableState;
let tableOptions: Partial<TableOptions<Row>>;
// The other entity's own initial state and table options, so a test catches a table that keeps reading the first
// entity's config after a switch.
let otherInitialState: InitialTableState | undefined;
let otherTableOptions: Partial<TableOptions<Row>>;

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
        expanded: EXPANDED,
        grouping: [],
        rowDisclosure: { "1": true },
        rowPreview: undefined,
        rowSelection: {},
        sorting: SORTING,
      },
      [OTHER_ENTITY_LIST_TYPE]: {
        columnVisibility: { size: false },
        expanded: true,
        grouping: [],
        rowDisclosure: {},
        rowPreview: undefined,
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
/**
 * Creates an entity's config, with that entity's initial state and table options.
 * @param route - Entity list type.
 * @returns Entity config.
 */
function createEntityConfig(route: string): EntityConfig<Row> {
  const options = {
    [ENTITY_LIST_TYPE]: { initialState, ...tableOptions },
    // An entity without an initial state leaves the key out, as an app's config does.
    [OTHER_ENTITY_LIST_TYPE]:
      otherInitialState === undefined
        ? otherTableOptions
        : { initialState: otherInitialState, ...otherTableOptions },
  }[route];
  return {
    exploreMode,
    getId: (row: Row): string => row.id,
    list: {
      columns: [
        { componentConfig: {}, header: "Name", id: "name", width: "auto" },
      ],
      tableOptions: options,
    },
    route,
  } as unknown as EntityConfig<Row>;
}

jest.unstable_mockModule("../src/hooks/useConfig", () => ({
  useConfig: jest.fn(() => ({
    config: {
      entities: [ENTITY_LIST_TYPE, OTHER_ENTITY_LIST_TYPE].map(
        createEntityConfig,
      ),
    },
    entityConfig: createEntityConfig(ENTITY_LIST_TYPE),
  })),
}));
jest.unstable_mockModule("../src/hooks/useExploreState", () => ({
  useExploreState: jest.fn(() => ({ exploreDispatch, exploreState })),
}));

const { useAdapter: useStateAdapter } =
  await import("../src/views/ExploreView/entityList/table/state/adapter/useAdapter");
const { useAdapter: useClientFilterAdapter } =
  await import("../src/views/ExploreView/entityList/table/strategies/CSFetchCSFilter/adapter/useAdapter");
const { useAdapter: useServerFilterAdapter } =
  await import("../src/views/ExploreView/entityList/table/strategies/SSFetchSSFilter/adapter/useAdapter");
const { useAdapter } =
  await import("../src/views/ExploreView/entityList/table/adapter/useAdapter");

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
  mockCssSupports(false);
  exploreDispatch.mockClear();
  track.mockClear();
  exploreMode = EXPLORE_MODE.CS_FETCH_CS_FILTERING;
  exploreState = createExploreState();
  initialState = {};
  otherInitialState = {};
  otherTableOptions = {};
  tableOptions = {};
});

describe("explore state table adapter", () => {
  it("supplies the explore state's table state for the current tab", () => {
    const { result } = renderHook(() => useStateAdapter<Row>(ENTITY_LIST_TYPE));
    const { adapter } = result.current;

    expect(adapter.state).toEqual({
      columnVisibility: {},
      expanded: EXPANDED,
      grouping: [],
      pagination: { pageIndex: 0, pageSize: 25 },
      rowDisclosure: { "1": true },
      rowPreview: undefined,
      rowSelection: {},
      sorting: SORTING,
    });
  });

  it("supplies the page's entity list's table state while the explore state is on another tab", () => {
    exploreState = createExploreState({
      entityPageState: {
        ...exploreState.entityPageState,
        [ENTITY_LIST_TYPE]: {
          ...exploreState.entityPageState[ENTITY_LIST_TYPE],
          grouping: ["name"],
          rowPreview: { "1": true },
        },
      },
      // The explore state's own row preview is still the other tab's open preview.
      rowPreview: { "1": true },
    });

    const { result } = renderHook(() =>
      useStateAdapter<Row>(OTHER_ENTITY_LIST_TYPE),
    );

    expect(result.current.adapter.state).toMatchObject({
      columnVisibility: { size: false },
      expanded: true,
      grouping: [],
      rowDisclosure: {},
      rowPreview: undefined,
      sorting: OTHER_SORTING,
    });
  });

  // The page's entity list, not the explore state's tab, names the entity whose cards changed: they differ for a
  // render during an entity switch.
  it("sends a row disclosure change to the explore state for the page's entity list", () => {
    const { result } = renderHook(() =>
      useStateAdapter<Row>(OTHER_ENTITY_LIST_TYPE),
    );
    const updaterOrValue = { "2": true };

    result.current.adapter.onRowDisclosureChange?.(updaterOrValue);

    expect(exploreDispatch).toHaveBeenCalledWith({
      payload: { entityListType: OTHER_ENTITY_LIST_TYPE, updaterOrValue },
      type: ExploreActionKind.UpdateRowDisclosure,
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
    exploreState = createExploreState({
      entityPageState: {
        ...exploreState.entityPageState,
        [ENTITY_LIST_TYPE]: {
          ...exploreState.entityPageState[ENTITY_LIST_TYPE],
          rowPreview: { "1": true },
        },
      },
    });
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

  it("sends column visibility and grouping changes, and column visibility resets, to the explore state", () => {
    const { result } = renderHook(() => useStateAdapter<Row>(ENTITY_LIST_TYPE));
    const columnVisibility = { name: false };
    const grouping = ["name"];

    result.current.adapter.onColumnVisibilityChange?.(columnVisibility);
    result.current.adapter.onGroupingChange?.(grouping);
    result.current.adapter.onColumnVisibilityReset?.();

    expect(exploreDispatch).toHaveBeenCalledWith({
      payload: { updaterOrValue: columnVisibility },
      type: ExploreActionKind.UpdateColumnVisibility,
    });
    expect(exploreDispatch).toHaveBeenCalledWith({
      payload: { updaterOrValue: grouping },
      type: ExploreActionKind.UpdateGrouping,
    });
    expect(exploreDispatch).toHaveBeenCalledWith({
      payload: undefined,
      type: ExploreActionKind.ResetColumnVisibility,
    });
  });

  // The page's entity list, not the explore state's tab, names the entity whose rows changed: they differ for a
  // render during an entity switch.
  it("sends an expanded row change to the explore state for the page's entity list", () => {
    const { result } = renderHook(() =>
      useStateAdapter<Row>(OTHER_ENTITY_LIST_TYPE),
    );
    const expanded = { "name:b": true };

    result.current.adapter.onExpandedChange?.(expanded);

    expect(exploreDispatch).toHaveBeenCalledWith({
      payload: {
        entityListType: OTHER_ENTITY_LIST_TYPE,
        updaterOrValue: expanded,
      },
      type: ExploreActionKind.UpdateExpanded,
    });
  });

  it("keys the table's rows by the entity's id, not the row index", () => {
    const { result } = renderHook(() => useAdapter<Row>(ENTITY_LIST_TYPE));

    expect(
      result.current.table.getCoreRowModel().rows.map(({ id }) => id),
    ).toEqual(["1", "2"]);
  });
});

describe.each([
  ["client-side filter", useClientFilterAdapter],
  ["server-side filter", useServerFilterAdapter],
])("%s strategy adapter", (_, useStrategyAdapter) => {
  it("supplies the entity's columns and row identifier, the explore state's rows and page count, and the table state", () => {
    const { result } = renderHook(() =>
      useStrategyAdapter<Row>(ENTITY_LIST_TYPE),
    );
    const { tableOptions: options } = result.current;

    expect(options.columns.map(({ id }) => id)).toEqual(
      expect.arrayContaining(["name"]),
    );
    expect(options.getRowId?.(LIST_ITEMS[1], 0)).toBe("2");
    expect(options.data).toBe(LIST_ITEMS);
    expect(options.pageCount).toBe(2);
    expect(options.state?.sorting).toBe(SORTING);
    expect(options.onSortingChange).toEqual(expect.any(Function));
  });

  it("supplies no rows while the explore state is on another tab", () => {
    const { result } = renderHook(() =>
      useStrategyAdapter<Row>(OTHER_ENTITY_LIST_TYPE),
    );

    expect(result.current.tableOptions.data).toEqual([]);
  });

  it("supplies the entity's configured table options, which override the strategy's", () => {
    tableOptions = { enableGrouping: true, enableMultiSort: true };

    const { result } = renderHook(() =>
      useStrategyAdapter<Row>(ENTITY_LIST_TYPE),
    );

    expect(result.current.tableOptions.enableGrouping).toBe(true);
    expect(result.current.tableOptions.enableMultiSort).toBe(true);
  });

  describe("scroll element", () => {
    /**
     * Renders the strategy adapter and returns its virtualization scroll element.
     * @returns The table options' virtualization scroll element.
     */
    function getScrollElement(): unknown {
      const { result } = renderHook(() =>
        useStrategyAdapter<Row>(ENTITY_LIST_TYPE),
      );
      return result.current.tableOptions.virtualizationScrollElement;
    }

    it("virtualizes the rows against the table's own scroll box where the browser lacks the page scroll layout", () => {
      expect(getScrollElement()).toBe(VIRTUALIZATION_SCROLL_ELEMENT.TABLE);
    });

    it("virtualizes the rows against the page where the browser supports the page scroll layout", () => {
      mockCssSupports(true);
      expect(getScrollElement()).toBe(VIRTUALIZATION_SCROLL_ELEMENT.PAGE);
    });

    it("keeps its scroll element over the entity's configured table options, so the rows virtualize against the element the layout scrolls", () => {
      tableOptions = {
        virtualizationScrollElement: VIRTUALIZATION_SCROLL_ELEMENT.PAGE,
      };
      expect(getScrollElement()).toBe(VIRTUALIZATION_SCROLL_ELEMENT.TABLE);
    });
  });
});

/**
 * Renders the entity list table for an entity list type, which a rerender can change.
 * @param entityListType - Entity list type of the explore page.
 * @returns Render result, whose current value holds the table.
 */
function renderTable(
  entityListType = ENTITY_LIST_TYPE,
): ReturnType<
  typeof renderHook<{ table: Table<Row> }, { entityListType: string }>
> {
  return renderHook(
    ({ entityListType: type }: { entityListType: string }) =>
      useAdapter<Row>(type),
    { initialProps: { entityListType } },
  );
}

/**
 * Returns the names of a table's rows, in row model order.
 * @param table - Table.
 * @returns Row names.
 */
function getRowNames(table: Table<Row>): string[] {
  return table.getRowModel().rows.map(({ original }) => original.name);
}

describe("entity list table in a client-side filtering mode", () => {
  it("takes its column filters from the explore state's filters", () => {
    const { result } = renderTable();

    expect(result.current.table.getState().columnFilters).toEqual([
      { id: "name", value: ["a"] },
    ]);
    expect(getRowNames(result.current.table)).toEqual(["a"]);
  });

  it("sends the explore state its rows, filtered row count and filter categories", () => {
    renderTable();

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
          expanded: true,
          grouping: ["name"],
          rowSelection: {},
          sorting: SORTING,
        },
      },
      filterState: [],
    } as unknown as Partial<ExploreState>);
    tableOptions = {
      getExpandedRowModel: getExpandedRowModel(),
      getGroupedRowModel: getGroupedRowModel(),
    };

    renderTable();

    expect(getExploreResponses().at(-1)).toMatchObject({
      paginationResponse: { pageSize: 2, rows: 2 },
    });
  });

  it("sends nothing when the explore state is on another tab", () => {
    renderTable(OTHER_ENTITY_LIST_TYPE);

    expect(getExploreResponses()).toEqual([]);
  });

  it("sends nothing when the explore state has no rows", () => {
    exploreState = createExploreState({ listItems: [] });

    renderTable();

    expect(getExploreResponses()).toEqual([]);
  });

  it("sorts its own rows", () => {
    exploreState = createExploreState({
      entityPageState: {
        [ENTITY_LIST_TYPE]: {
          columnVisibility: {},
          grouping: [],
          rowSelection: {},
          sorting: [{ desc: true, id: "name" }],
        },
      },
      filterState: [],
    } as unknown as Partial<ExploreState>);

    const { result } = renderTable();

    expect(getRowNames(result.current.table)).toEqual(["b", "a"]);
  });
});

describe("entity list table in a server-side filtering mode", () => {
  beforeEach(() => {
    exploreMode = EXPLORE_MODE.SS_FETCH_SS_FILTERING;
  });

  it("never sends the explore state an explore response", () => {
    renderTable();

    expect(getExploreResponses()).toEqual([]);
  });

  it("sets no column filters from the explore state's filters, and shows every row it's given", () => {
    const { result } = renderTable();

    expect(result.current.table.getState().columnFilters).toEqual([]);
    expect(getRowNames(result.current.table)).toEqual(["a", "b"]);
  });
});

describe("entity list table in each explore mode", () => {
  it.each([
    [EXPLORE_MODE.CS_FETCH_CS_FILTERING, false],
    [EXPLORE_MODE.SS_FETCH_CS_FILTERING, false],
    [EXPLORE_MODE.SS_FETCH_SS_FILTERING, true],
  ])(
    "uses the strategy for %s, which filters on the server: %s",
    (mode, manual) => {
      exploreMode = mode;

      const { result } = renderTable();

      expect(result.current.table.options.manualFiltering).toBe(manual);
      expect(result.current.table.options.manualSorting).toBe(manual);
      expect(result.current.table.options.enableMultiSort).toBe(!manual);
    },
  );
});

describe("entity list table while the explore state is on another tab", () => {
  it.each([
    EXPLORE_MODE.CS_FETCH_CS_FILTERING,
    EXPLORE_MODE.SS_FETCH_CS_FILTERING,
    EXPLORE_MODE.SS_FETCH_SS_FILTERING,
  ])("builds no rows from the previous entity's rows in %s", (mode) => {
    exploreMode = mode;

    const { result } = renderTable(OTHER_ENTITY_LIST_TYPE);

    expect(result.current.table.getRowModel().rows).toHaveLength(0);
  });
});

describe("entity list table across explore modes", () => {
  beforeEach(() => {
    exploreMode = EXPLORE_MODE.SS_FETCH_SS_FILTERING;
  });

  it("keeps the same table when the explore mode changes", () => {
    const { rerender, result } = renderTable();
    const table = result.current.table;

    exploreMode = EXPLORE_MODE.CS_FETCH_CS_FILTERING;
    rerender({ entityListType: ENTITY_LIST_TYPE });
    expect(result.current.table).toBe(table);

    exploreMode = EXPLORE_MODE.SS_FETCH_SS_FILTERING;
    rerender({ entityListType: ENTITY_LIST_TYPE });
    expect(result.current.table).toBe(table);
  });

  it("copies the explore state's filters into the table on a switch into client-side filtering", () => {
    const { rerender, result } = renderTable();
    expect(result.current.table.getState().columnFilters).toEqual([]);

    exploreMode = EXPLORE_MODE.CS_FETCH_CS_FILTERING;
    rerender({ entityListType: ENTITY_LIST_TYPE });

    expect(result.current.table.getState().columnFilters).toEqual([
      { id: "name", value: ["a"] },
    ]);
  });

  it("filters rows on the client after a switch from server-side filtering, and not after a switch back", () => {
    const { rerender, result } = renderTable();
    expect(getRowNames(result.current.table)).toEqual(["a", "b"]);

    exploreMode = EXPLORE_MODE.CS_FETCH_CS_FILTERING;
    rerender({ entityListType: ENTITY_LIST_TYPE });
    expect(getRowNames(result.current.table)).toEqual(["a"]);

    exploreMode = EXPLORE_MODE.SS_FETCH_SS_FILTERING;
    rerender({ entityListType: ENTITY_LIST_TYPE });
    expect(getRowNames(result.current.table)).toEqual(["a", "b"]);
  });

  it("sorts rows on the client after a switch from server-side filtering, and not after a switch back", () => {
    exploreState = createExploreState({
      entityPageState: {
        [ENTITY_LIST_TYPE]: {
          columnVisibility: {},
          grouping: [],
          rowSelection: {},
          sorting: [{ desc: true, id: "name" }],
        },
      },
      filterState: [],
    } as unknown as Partial<ExploreState>);
    const { rerender, result } = renderTable();
    expect(getRowNames(result.current.table)).toEqual(["a", "b"]);

    exploreMode = EXPLORE_MODE.CS_FETCH_CS_FILTERING;
    rerender({ entityListType: ENTITY_LIST_TYPE });
    expect(getRowNames(result.current.table)).toEqual(["b", "a"]);

    exploreMode = EXPLORE_MODE.SS_FETCH_SS_FILTERING;
    rerender({ entityListType: ENTITY_LIST_TYPE });
    expect(getRowNames(result.current.table)).toEqual(["a", "b"]);
  });

  it("sorts by more than one column only in a client-side filtering mode", () => {
    const { rerender, result } = renderTable();
    expect(result.current.table.options.enableMultiSort).toBe(false);

    exploreMode = EXPLORE_MODE.CS_FETCH_CS_FILTERING;
    rerender({ entityListType: ENTITY_LIST_TYPE });
    expect(result.current.table.options.enableMultiSort).toBe(true);
  });
});

describe("entity list table on a switch to another entity", () => {
  /**
   * Switches the explore state, and the page, to the other entity, with the given initial state.
   * @param rerender - Rerenders the table.
   * @param nextInitialState - The other entity's initial state.
   */
  function switchEntity(
    rerender: (props: { entityListType: string }) => void,
    nextInitialState: InitialTableState,
  ): void {
    exploreState = createExploreState({ tabValue: OTHER_ENTITY_LIST_TYPE });
    otherInitialState = nextInitialState;
    rerender({ entityListType: OTHER_ENTITY_LIST_TYPE });
  }

  it("keeps the same table", () => {
    const { rerender, result } = renderTable();
    const table = result.current.table;

    switchEntity(rerender, {});

    expect(result.current.table).toBe(table);
  });

  it("keeps the explore state's filters in the table on a switch to an entity in the same filter group", () => {
    const { rerender, result } = renderTable();
    // Entities in one filter group share the explore state's filters, the same object.
    const { filterState } = exploreState;

    exploreState = createExploreState({
      filterState,
      tabValue: OTHER_ENTITY_LIST_TYPE,
    });
    otherInitialState = { columnFilters: [] };
    rerender({ entityListType: OTHER_ENTITY_LIST_TYPE });

    // The table keeps the column filters it took from the explore state's filters, which haven't changed.
    expect(result.current.table.getState().columnFilters).toEqual([
      { id: "name", value: ["a"] },
    ]);
  });

  it("clears the options the previous entity set and the new entity doesn't", () => {
    tableOptions = {
      columnVisibilityPresets: [
        { columnVisibility: { name: false }, key: "default", label: "Default" },
      ],
      downloadFilename: "datasets",
      enableMultiRowDisclosure: false,
      enableRowDisclosure: false,
      enableRowPosition: true,
      enableRowPreview: true,
      enableRowSelection: false,
      getRowCanDisclose: (): boolean => false,
      meta: { entity: "datasets" },
    };
    const { rerender, result } = renderTable();
    expect(result.current.table.options.downloadFilename).toBe("datasets");

    switchEntity(rerender, {});

    const { options } = result.current.table;
    expect(options.columnVisibilityPresets).toBeUndefined();
    expect(options.downloadFilename).toBeUndefined();
    expect(options.enableMultiRowDisclosure).toBe(true);
    expect(options.enableRowDisclosure).toBe(true);
    expect(options.enableRowPosition).toBe(false);
    expect(options.enableRowPreview).toBe(false);
    expect(options.enableRowSelection).toBe(true);
    expect(options.getRowCanDisclose).toBeUndefined();
    expect(options.meta).toBeUndefined();
  });

  it("takes the explore state's expanded rows for the new entity", () => {
    // Both entities are grouped by name: the first opens group "a", the other opens every group.
    const grouped = {
      getExpandedRowModel: getExpandedRowModel(),
      getGroupedRowModel: getGroupedRowModel(),
    };
    exploreState = createExploreState({ filterState: [] });
    for (const entity of Object.values(exploreState.entityPageState)) {
      entity.grouping = ["name"];
    }
    tableOptions = grouped;
    otherTableOptions = grouped;
    const { rerender, result } = renderTable();
    const { entityPageState } = exploreState;

    exploreState = createExploreState({
      entityPageState,
      filterState: [],
      tabValue: OTHER_ENTITY_LIST_TYPE,
    });
    rerender({ entityListType: OTHER_ENTITY_LIST_TYPE });

    const { table } = result.current;
    expect(table.getState().expanded).toBe(true);
    expect(
      table
        .getRowModel()
        .rows.filter((row) => row.getIsGrouped())
        .map((row) => row.getIsExpanded()),
    ).toEqual([true, true]);
  });

  it("takes the explore state's sorting for the new entity, and sends the explore state no change", () => {
    const { rerender, result } = renderTable();
    exploreDispatch.mockClear();

    switchEntity(rerender, { sorting: SORTING });

    expect(result.current.table.getState().sorting).toEqual(OTHER_SORTING);
    expect(exploreDispatch).not.toHaveBeenCalledWith(
      expect.objectContaining({ type: ExploreActionKind.UpdateSorting }),
    );
  });

  it("gives a reset TanStack's default after a switch to an entity without an initial state", () => {
    initialState = { sorting: SORTING };
    const { rerender, result } = renderTable();

    exploreState = createExploreState({ tabValue: OTHER_ENTITY_LIST_TYPE });
    otherInitialState = undefined;
    rerender({ entityListType: OTHER_ENTITY_LIST_TYPE });
    exploreDispatch.mockClear();
    act(() => result.current.table.resetSorting());

    expect(exploreDispatch).toHaveBeenCalledWith({
      payload: [],
      type: ExploreActionKind.UpdateSorting,
    });
  });

  it("gives the new entity's initial state to a reset after the switch", () => {
    initialState = { sorting: SORTING };
    const { rerender, result } = renderTable();

    switchEntity(rerender, { sorting: OTHER_SORTING });
    exploreDispatch.mockClear();
    act(() => result.current.table.resetSorting());

    expect(exploreDispatch).toHaveBeenCalledWith({
      payload: OTHER_SORTING,
      type: ExploreActionKind.UpdateSorting,
    });
  });
});

describe("entity list table's initial state", () => {
  it("passes the entity's configured initial state to the table unchanged", () => {
    initialState = { columnVisibility: { name: false }, sorting: SORTING };

    const { result } = renderTable();

    expect(result.current.table.options.initialState).toBe(initialState);
  });

  it("resets column visibility through the explore state, before and after a switch to another entity", () => {
    initialState = { columnVisibility: { name: false } };
    const { rerender, result } = renderTable();
    const reset = {
      payload: undefined,
      type: ExploreActionKind.ResetColumnVisibility,
    };

    exploreDispatch.mockClear();
    act(() => handleResetVisibilityState(result.current.table));
    expect(exploreDispatch).toHaveBeenCalledWith(reset);

    exploreState = createExploreState({ tabValue: OTHER_ENTITY_LIST_TYPE });
    otherInitialState = { columnVisibility: { name: true } };
    rerender({ entityListType: OTHER_ENTITY_LIST_TYPE });
    exploreDispatch.mockClear();
    act(() => handleResetVisibilityState(result.current.table));

    // The explore state resets the current entity's column visibility; the table never sets it itself.
    expect(exploreDispatch).toHaveBeenCalledTimes(1);
    expect(exploreDispatch).toHaveBeenCalledWith(reset);
  });
});
