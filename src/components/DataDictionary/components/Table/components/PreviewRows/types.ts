import { Row, RowData } from "@tanstack/react-table";

/**
 * Props for the data dictionary's PreviewRows component.
 */
export interface PreviewRowsProps<T extends RowData> {
  rows: Row<T>[];
}
