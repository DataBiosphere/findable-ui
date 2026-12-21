import { Row, RowData, Table } from "@tanstack/react-table";
import { ROW_DIRECTION } from "../../../../../Table/common/entities";

/**
 * Props for the data dictionary's TableBody component.
 */
export interface TableBodyProps<T extends RowData> {
  rowDirection: ROW_DIRECTION;
  rows: Row<T>[];
  table: Table<T>;
}
