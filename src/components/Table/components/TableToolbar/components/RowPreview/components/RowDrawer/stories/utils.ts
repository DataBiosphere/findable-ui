import type { Table } from "@tanstack/react-table";
import { closeRowPreview } from "../../../../../../../../../providers/exploreState/utils";
import type { Row } from "./types";

/**
 * Searches the table's rows and closes the row preview, as the explore view does when a filter applies.
 * @param table - Table.
 * @param value - Search text.
 */
export function searchRows(table: Table<Row>, value: string): void {
  table.setGlobalFilter(value);
  table.setRowPreview(closeRowPreview);
}
