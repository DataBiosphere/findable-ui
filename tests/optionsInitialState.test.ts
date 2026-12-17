import {
  type ColumnDef,
  createTable,
  functionalUpdate,
  getCoreRowModel,
  type InitialTableState,
  type Table,
  type TableFeature,
  type TableState,
} from "@tanstack/react-table";
import { handleClearGroupingState } from "../src/components/Table/components/TableFeatures/ColumnGrouping/utils";
import { OPTIONS_INITIAL_STATE } from "../src/components/Table/features/OptionsInitialState/constants";
import { ROW_PREVIEW } from "../src/components/Table/features/RowPreview/constants";

interface Row {
  id: string;
  name: string;
  size: number;
}

const COLUMNS: ColumnDef<Row>[] = [
  { accessorKey: "name", id: "name" },
  { accessorKey: "size", id: "size" },
];
const DATA: Row[] = [
  { id: "1", name: "a", size: 1 },
  { id: "2", name: "b", size: 2 },
];

// The first entity's initial state: every part differs from TanStack's default.
const INITIAL_STATE_A: InitialTableState = {
  columnFilters: [{ id: "name", value: ["a"] }],
  columnVisibility: { size: false },
  expanded: { "1": true },
  grouping: ["name"],
  pagination: { pageIndex: 2, pageSize: 50 },
  rowSelection: { "1": true },
  sorting: [{ desc: false, id: "name" }],
};

// The next entity's initial state: every part differs from TanStack's default and from the first entity's.
const INITIAL_STATE_B: InitialTableState = {
  columnFilters: [{ id: "size", value: ["b"] }],
  columnVisibility: { name: false },
  expanded: true,
  grouping: ["size"],
  pagination: { pageIndex: 1, pageSize: 10 },
  rowSelection: { "2": true },
  sorting: [{ desc: true, id: "size" }],
};

/**
 * Creates a table with the given features and initial state, keeping its state as `useReactTable` does: its state
 * starts as its initial state, and each state change updates it.
 * @param features - Custom table features.
 * @param initialState - Initial state of the first options.
 * @returns The table, and a function that gives the table new options with another initial state.
 */
function createTestTable(
  features: TableFeature[],
  initialState: InitialTableState,
): {
  setInitialState: (initialState: InitialTableState) => void;
  table: Table<Row>;
} {
  const table = createTable<Row>({
    _features: features,
    columns: COLUMNS,
    data: DATA,
    enableSorting: true,
    getCoreRowModel: getCoreRowModel(),
    getRowId: (row) => row.id,
    initialState,
    onStateChange: () => undefined,
    renderFallbackValue: null,
    state: {},
  });
  let state: TableState = table.initialState;
  const setInitialState = (next: InitialTableState): void => {
    table.setOptions((prev) => ({
      ...prev,
      initialState: next,
      onStateChange: (updater): void => {
        state = functionalUpdate(updater, state);
        table.setOptions((options) => ({ ...options, state }));
      },
      state,
    }));
  };
  setInitialState(initialState);
  return { setInitialState, table };
}

/**
 * Returns the initial state TanStack builds for a new table with findable-ui's row preview feature.
 * @param initialState - Initial state option.
 * @returns Initial state.
 */
function getNewTableInitialState(initialState: InitialTableState): TableState {
  return createTestTable([ROW_PREVIEW], initialState).table.initialState;
}

/**
 * Creates a table with the options initial state feature, first given the first entity's initial state, then the next
 * entity's.
 * @param next - The next entity's initial state.
 * @returns Table.
 */
function createSwitchedTable(next: InitialTableState): Table<Row> {
  const { setInitialState, table } = createTestTable(
    [ROW_PREVIEW, OPTIONS_INITIAL_STATE],
    INITIAL_STATE_A,
  );
  setInitialState(next);
  return table;
}

describe("OPTIONS_INITIAL_STATE", () => {
  it("computes the initial state from the current options", () => {
    const table = createSwitchedTable(INITIAL_STATE_B);

    expect(table.initialState).toStrictEqual(
      getNewTableInitialState(INITIAL_STATE_B),
    );
    expect(table.initialState).toHaveProperty("rowPreview", undefined);
  });

  it.each([
    ["resetColumnFilters", "columnFilters"],
    ["resetColumnVisibility", "columnVisibility"],
    ["resetExpanded", "expanded"],
    ["resetGrouping", "grouping"],
    ["resetPagination", "pagination"],
    ["resetRowSelection", "rowSelection"],
    ["resetSorting", "sorting"],
  ] as const)(
    "%s resets %s to the current options' initial state",
    (reset, key) => {
      const table = createSwitchedTable(INITIAL_STATE_B);
      expect(table.getState()[key]).toEqual(INITIAL_STATE_A[key]);

      table[reset]();

      expect(table.getState()[key]).toEqual(INITIAL_STATE_B[key]);
    },
  );

  it("falls back to TanStack's default for a part the current options don't set", () => {
    const table = createSwitchedTable({});

    table.resetSorting();

    expect(table.getState().sorting).toEqual([]);
  });

  it("resets the whole table to the current options' initial state", () => {
    const table = createSwitchedTable(INITIAL_STATE_B);

    table.reset();

    expect(table.getState()).toStrictEqual(
      getNewTableInitialState(INITIAL_STATE_B),
    );
  });

  it("restores the current options' initial sorting when the grouping is cleared", () => {
    const table = createSwitchedTable(INITIAL_STATE_B);

    handleClearGroupingState(table);

    expect(table.getState().grouping).toEqual([]);
    expect(table.getState().sorting).toEqual(INITIAL_STATE_B.sorting);
  });
});
