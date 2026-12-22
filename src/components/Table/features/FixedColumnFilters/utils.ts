import type { ColumnFiltersState, RowData, Table } from "@tanstack/react-table";

/**
 * Returns the table's fixed column filters, from its `fixedColumnFilters` option.
 * @param table - Table.
 * @returns The fixed column filters, or none when the option isn't set.
 */
export function getFixedColumnFilters<T extends RowData>(
  table: Table<T>,
): ColumnFiltersState {
  return table.options.fixedColumnFilters ?? [];
}
