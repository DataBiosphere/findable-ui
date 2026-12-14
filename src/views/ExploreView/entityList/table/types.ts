import type { Table } from "@tanstack/react-table";

/**
 * The entity list's TanStack table, as a table strategy passes it to its children.
 */
export interface EntityListTable<T = unknown> {
  table: Table<T>;
}
