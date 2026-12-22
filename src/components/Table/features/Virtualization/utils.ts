import { RowData, Table } from "@tanstack/react-table";

/**
 * Returns whether the table's rows are virtualized: the `enableVirtualization` option, false by default.
 * @param table - Table.
 * @returns True if the table's rows are virtualized.
 */
export function getCanVirtualize<T extends RowData>(table: Table<T>): boolean {
  return table.options.enableVirtualization ?? false;
}
