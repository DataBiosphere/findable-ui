import type { ColumnDef, Table, TableOptions } from "@tanstack/react-table";
import { renderHook } from "@testing-library/react";
import { useTable as useClientTable } from "../src/views/ExploreView/entityList/table/strategies/CSFetchCSFilter/table/useTable";
import { useTable as useServerTable } from "../src/views/ExploreView/entityList/table/strategies/SSFetchSSFilter/table/useTable";

interface Row {
  name: string;
}

const COLUMNS: ColumnDef<Row>[] = [{ accessorKey: "name", id: "name" }];
const DATA: Row[] = [{ name: "a" }, { name: "b" }];

/**
 * Renders a table hook with the given options and returns the table.
 * @param useTable - Table hook.
 * @param options - Extra options.
 * @returns Table.
 */
function renderTable(
  useTable: (options: Omit<TableOptions<Row>, "getCoreRowModel">) => Table<Row>,
  options: Partial<TableOptions<Row>> = {},
): Table<Row> {
  const { result } = renderHook(() =>
    useTable({ columns: COLUMNS, data: DATA, ...options }),
  );
  return result.current;
}

describe("entity list table options", () => {
  describe("server-side filter table", () => {
    it("filters and sorts on the server, one column at a time", () => {
      const { options } = renderTable(useServerTable);

      expect(options.manualFiltering).toBe(true);
      expect(options.manualSorting).toBe(true);
      expect(options.manualPagination).toBe(true);
      expect(options.enableMultiSort).toBe(false);
      expect(options.getFilteredRowModel).toBeUndefined();
      expect(options.getSortedRowModel).toBeUndefined();
      expect(options.getFacetedRowModel).toBeUndefined();
    });

    it("lets the options passed in override its own", () => {
      const { options } = renderTable(useServerTable, {
        enableMultiSort: true,
        enableTableDownload: true,
      });

      expect(options.enableMultiSort).toBe(true);
      expect(options.enableTableDownload).toBe(true);
    });
  });

  describe("client-side filter table", () => {
    it("filters, facets and sorts its own rows, by more than one column", () => {
      const { options } = renderTable(useClientTable);

      expect(options.manualFiltering).toBeUndefined();
      expect(options.manualSorting).toBe(false);
      expect(options.manualPagination).toBe(true);
      expect(options.enableMultiSort).toBe(true);
      expect(options.getFilteredRowModel).toBeDefined();
      expect(options.getSortedRowModel).toBeDefined();
      expect(options.getFacetedRowModel).toBeDefined();
      expect(options.getFacetedUniqueValues).toBeDefined();
      expect(options.getFacetedMinMaxValues).toBeDefined();
    });

    it("lets the options passed in override its own", () => {
      const { options } = renderTable(useClientTable, {
        enableMultiSort: false,
        enableTableDownload: true,
      });

      expect(options.enableMultiSort).toBe(false);
      expect(options.enableTableDownload).toBe(true);
    });
  });

  it.each([
    ["server-side", useServerTable],
    ["client-side", useClientTable],
  ])(
    "registers findable-ui's arrIncludesSome and enables column filters on the %s table",
    (_name, useTable) => {
      const { options } = renderTable(useTable);

      expect(options.enableColumnFilters).toBe(true);
      expect(options.enableFilters).toBe(true);
      expect(options.filterFns).toHaveProperty("arrIncludesSome");
      expect(options.enableTableDownload).toBe(false);
    },
  );
});
