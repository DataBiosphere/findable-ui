import { Column, RowData } from "@tanstack/react-table";
import { BaseComponentProps } from "../../../../../../types";

/**
 * Props for the ColumnFilterTag component.
 */
export interface ColumnFilterTagProps<
  T extends RowData,
> extends BaseComponentProps {
  column: Column<T>;
}
