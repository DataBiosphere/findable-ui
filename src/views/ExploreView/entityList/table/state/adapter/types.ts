import type { RowData, TableOptions } from "@tanstack/react-table";

/**
 * Table options the explore state supplies to an entity list table: the table state, and the handlers that send table
 * changes to the explore state.
 */
export type StateAdapterOptions<T extends RowData> = Pick<
  TableOptions<T>,
  | "onColumnVisibilityChange"
  | "onColumnVisibilityReset"
  | "onExpandedChange"
  | "onExpandedReset"
  | "onGroupingChange"
  | "onRowDisclosureChange"
  | "onRowPreviewChange"
  | "onRowSelectionChange"
  | "onSortingChange"
  | "state"
>;

/**
 * Return type of the explore state adapter.
 */
export interface UseAdapter<T extends RowData> {
  adapter: StateAdapterOptions<T>;
}
