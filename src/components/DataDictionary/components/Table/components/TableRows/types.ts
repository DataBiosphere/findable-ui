import { Row, RowData, Table } from "@tanstack/react-table";

/**
 * Props for the data dictionary's desktop TableRows component.
 */
export interface TableRowsProps<T extends RowData> {
  rows: Row<T>[];
  table: Table<T>;
}
