import type { RowData, Table, TableOptions } from "@tanstack/react-table";

/**
 * The entity list's TanStack table, as the table selector passes it to its children.
 */
export interface EntityListTable<T = unknown> {
  table: Table<T>;
}

/**
 * Table options of a table strategy. Every strategy sets each option that differs between strategies, because TanStack
 * keeps an option that a later render leaves out: an option one strategy left out would keep the other strategy's
 * value after a switch to an entity in another explore mode.
 */
export type StrategyTableOptions<T extends RowData> = TableOptions<T> & {
  [
    K in
      | "enableMultiSort"
      | "getFacetedMinMaxValues"
      | "getFacetedRowModel"
      | "getFacetedUniqueValues"
      | "getFilteredRowModel"
      | "getSortedRowModel"
      | "manualFiltering"
      | "manualSorting"
  ]-?: TableOptions<T>[K];
};

/**
 * Return type of a table strategy's adapter: the strategy's table options for the current entity.
 */
export interface StrategyAdapter<T extends RowData> {
  tableOptions: StrategyTableOptions<T>;
}
