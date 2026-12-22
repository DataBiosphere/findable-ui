import {
  type ColumnFiltersState,
  getCoreRowModel,
  useReactTable,
} from "@tanstack/react-table";
import { renderHook } from "@testing-library/react";
import { FIXED_COLUMN_FILTERS } from "../src/components/Table/features/FixedColumnFilters/constants";

const FIXED_COLUMN_FILTERS_OPTION: ColumnFiltersState = [
  { id: "accessible", value: [true] },
];

describe("FIXED_COLUMN_FILTERS", () => {
  it("should return the fixedColumnFilters option", () => {
    const table = renderTable(FIXED_COLUMN_FILTERS_OPTION);
    expect(table.getFixedColumnFilters?.()).toBe(FIXED_COLUMN_FILTERS_OPTION);
  });

  it("should return no filters when the option isn't set", () => {
    expect(renderTable(undefined).getFixedColumnFilters?.()).toEqual([]);
  });
});

/**
 * Renders a table with the fixed column filters feature.
 * @param fixedColumnFilters - The fixedColumnFilters option.
 * @returns Table.
 */
function renderTable(
  fixedColumnFilters: ColumnFiltersState | undefined,
): ReturnType<typeof useReactTable<object>> {
  const { result } = renderHook(() =>
    useReactTable<object>({
      _features: [FIXED_COLUMN_FILTERS],
      columns: [],
      data: [],
      fixedColumnFilters,
      getCoreRowModel: getCoreRowModel(),
    }),
  );
  return result.current;
}
