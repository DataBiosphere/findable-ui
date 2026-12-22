import { Row, RowData } from "@tanstack/react-table";
import type { TableVirtualizer } from "../../hooks/UseVirtualization/types";

/**
 * Returns the indexes of the rows to render: the virtualizer's current virtual items, or every row when the table doesn't
 * virtualize its rows.
 * @param rows - Rows.
 * @param virtualizer - Row virtualizer; undefined when the table doesn't virtualize its rows.
 * @returns The indexes of the rows to render.
 */
export function getRowIndexes<T extends RowData>(
  rows: Row<T>[],
  virtualizer: TableVirtualizer | undefined,
): number[] {
  if (!virtualizer) return rows.map((_, index) => index);
  return virtualizer.getVirtualItems().map(({ index }) => index);
}
