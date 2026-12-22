import type { ColumnDef, RowData } from "@tanstack/react-table";
import { CORE_FEATURES } from "../src/components/Table/coreOptions/features/constants";
import { OPTIONS_INITIAL_STATE } from "../src/components/Table/features/OptionsInitialState/constants";
import {
  VIRTUALIZATION,
  VIRTUALIZATION_SCROLL_ELEMENT,
} from "../src/components/Table/features/Virtualization/constants";
import { getTableOptions as getClientFilterTableOptions } from "../src/views/ExploreView/entityList/table/strategies/CSFetchCSFilter/tableOptions/utils";
import { getTableOptions as getServerFilterTableOptions } from "../src/views/ExploreView/entityList/table/strategies/SSFetchSSFilter/tableOptions/utils";

interface Row {
  id: string;
}

const COLUMNS: ColumnDef<Row>[] = [{ accessorKey: "id", id: "id" }];
const DATA: Row[] = [{ id: "1" }];
const STATE = { sorting: [{ desc: true, id: "id" }] };

// Options that differ between the strategies: each strategy sets every one of them, so that a switch to the other
// strategy replaces them all.
const STRATEGY_KEYS = [
  "enableMultiSort",
  "getFacetedMinMaxValues",
  "getFacetedRowModel",
  "getFacetedUniqueValues",
  "getFilteredRowModel",
  "getSortedRowModel",
  "manualFiltering",
  "manualSorting",
];

/**
 * Returns a row's identifier.
 * @param row - Row.
 * @returns Row identifier.
 */
function getRowId(row: Row): string {
  return row.id;
}

describe.each([
  ["client-side filter", getClientFilterTableOptions],
  ["server-side filter", getServerFilterTableOptions],
])("%s strategy table options", (_, getTableOptions) => {
  it("passes the columns, rows, row identifier, page count and state through", () => {
    const options = getTableOptions<Row>({
      columns: COLUMNS,
      data: DATA,
      getRowId,
      pageCount: 3,
      state: STATE,
    });

    expect(options.columns).toBe(COLUMNS);
    expect(options.data).toBe(DATA);
    expect(options.getRowId).toBe(getRowId);
    expect(options.pageCount).toBe(3);
    expect(options.state).toBe(STATE);
  });

  it("registers findable-ui's table features, then the options initial state feature, and the core row model", () => {
    const options = getTableOptions<Row>({ columns: COLUMNS, data: DATA });

    expect(options._features).toEqual([
      ...CORE_FEATURES,
      OPTIONS_INITIAL_STATE,
    ]);
    expect(options.getCoreRowModel).toEqual(expect.any(Function));
  });

  it("virtualizes its rows against the page", () => {
    const options = getTableOptions<Row>({ columns: COLUMNS, data: DATA });

    expect(options._features).toContain(VIRTUALIZATION);
    expect(options).toMatchObject({
      enableVirtualization: true,
      virtualizationScrollElement: VIRTUALIZATION_SCROLL_ELEMENT.PAGE,
    });
  });

  it("sets the feature options, with a default for each option an entity can set", () => {
    const options = getTableOptions<Row>({ columns: COLUMNS, data: DATA });

    expect(options).toMatchObject({
      autoResetExpanded: false,
      enableColumnFilters: true,
      enableExpanding: false,
      enableFilters: true,
      enableGrouping: false,
      enableHiding: true,
      enableSorting: true,
      enableSortingInteraction: true,
      enableSortingRemoval: false,
      enableTableDownload: false,
      manualPagination: true,
    });
    expect(options).toHaveProperty("columnVisibilityPresets", undefined);
    expect(options).toHaveProperty("downloadFilename", undefined);
    expect(options).toHaveProperty("fixedColumnFilters", undefined);
    expect(options).toHaveProperty("initialState", undefined);
    expect(options).toHaveProperty("meta", undefined);
    expect(options).toHaveProperty("getRowCanDisclose", undefined);
    expect(options).toMatchObject({
      enableMultiRowDisclosure: true,
      enableMultiRowSelection: true,
      enableRowDisclosure: true,
      enableRowPosition: false,
      enableRowPreview: false,
      enableRowSelection: true,
      enableSubRowSelection: true,
    });
    expect(options.filterFns).toHaveProperty("arrIncludesSome");
    expect(options.getExpandedRowModel).toEqual(expect.any(Function));
    expect(options.getGroupedRowModel).toEqual(expect.any(Function));
  });

  it("sets every option that differs between the strategies", () => {
    const options = getTableOptions<Row>({ columns: COLUMNS, data: DATA });

    for (const key of STRATEGY_KEYS) expect(options).toHaveProperty(key);
  });

  it("lets the options passed in, such as the entity's configured table options, override the strategy's", () => {
    const options = getTableOptions<Row>({
      columns: COLUMNS,
      data: DATA,
      enableGrouping: true,
      enableMultiSort: true,
      enableSortingRemoval: true,
      manualPagination: false,
    });

    expect(options.enableGrouping).toBe(true);
    expect(options.enableMultiSort).toBe(true);
    expect(options.enableSortingRemoval).toBe(true);
    expect(options.manualPagination).toBe(false);
  });

  it("lets the options passed in override the strategy's own settings", () => {
    const defaults = getTableOptions<Row>({ columns: COLUMNS, data: DATA });
    const options = getTableOptions<Row>({
      columns: COLUMNS,
      data: DATA,
      enableMultiSort: !defaults.enableMultiSort,
      manualFiltering: !defaults.manualFiltering,
      manualSorting: !defaults.manualSorting,
    });

    expect(options.enableMultiSort).toBe(!defaults.enableMultiSort);
    expect(options.manualFiltering).toBe(!defaults.manualFiltering);
    expect(options.manualSorting).toBe(!defaults.manualSorting);
  });
});

describe("client-side filter strategy table options", () => {
  it("filters, facets and sorts its own rows, by more than one column", () => {
    const options = getClientFilterTableOptions<RowData>({
      columns: [],
      data: [],
    });

    expect(options.enableMultiSort).toBe(true);
    expect(options.manualFiltering).toBe(false);
    expect(options.manualSorting).toBe(false);
    expect(options.getFacetedMinMaxValues).toEqual(expect.any(Function));
    expect(options.getFacetedRowModel).toEqual(expect.any(Function));
    expect(options.getFacetedUniqueValues).toEqual(expect.any(Function));
    expect(options.getFilteredRowModel).toEqual(expect.any(Function));
    expect(options.getSortedRowModel).toEqual(expect.any(Function));
  });
});

describe("server-side filter strategy table options", () => {
  it("leaves filtering and sorting to the server, sorting by one column at a time", () => {
    const options = getServerFilterTableOptions<RowData>({
      columns: [],
      data: [],
    });

    expect(options).toMatchObject({
      enableMultiSort: false,
      getFacetedMinMaxValues: undefined,
      getFacetedRowModel: undefined,
      getFacetedUniqueValues: undefined,
      getFilteredRowModel: undefined,
      getSortedRowModel: undefined,
      manualFiltering: true,
      manualSorting: true,
    });
  });
});
