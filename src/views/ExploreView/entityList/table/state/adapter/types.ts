import type { RowData, TableOptions } from "@tanstack/react-table";

/**
 * Table options the explore state supplies to an entity list table: the entity's columns and row identifier, the
 * explore state's rows, page count and table state, and the handlers that send table changes to the explore state.
 */
export type StateAdapterOptions<T extends RowData> = Pick<
  TableOptions<T>,
  | "columns"
  | "data"
  | "getRowId"
  | "onRowPreviewChange"
  | "onRowSelectionChange"
  | "onSortingChange"
  | "pageCount"
  | "state"
>;

/**
 * Return type of the explore state adapter.
 */
export interface UseAdapter<T extends RowData> {
  adapter: StateAdapterOptions<T>;
}
