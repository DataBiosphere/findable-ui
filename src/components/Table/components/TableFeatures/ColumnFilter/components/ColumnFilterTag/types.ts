import { Column, RowData } from "@tanstack/react-table";
import { BaseComponentProps } from "../../../../../../types";

/**
 * Props for the ColumnFilterTag component.
 */
export interface ColumnFilterTagProps<
  T extends RowData,
> extends BaseComponentProps {
  column: Column<T>;
  /** Function invoked just before a chip's value is removed from the filter. */
  onRemoving?: () => void;
}
