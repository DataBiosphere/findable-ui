import type { RowData, RowSelectionOptions } from "@tanstack/react-table";

/**
 * Row selection options of an entity list table: TanStack's defaults, which an entity can change.
 */
export const ROW_SELECTION_OPTIONS: Pick<
  RowSelectionOptions<RowData>,
  "enableMultiRowSelection" | "enableRowSelection" | "enableSubRowSelection"
> = {
  enableMultiRowSelection: true,
  enableRowSelection: true,
  enableSubRowSelection: true,
};
