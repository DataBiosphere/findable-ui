import type { Column, RowData } from "@tanstack/react-table";
import { updater } from "../../utils";

/**
 * Returns a function that removes a value from the column's filter, invoking onRemoving first.
 * @param column - TanStack column.
 * @param value - Filter value to remove.
 * @param onRemoving - Function invoked just before the value is removed.
 * @returns The remove function.
 */
export function getRemoveHandler<T extends RowData>(
  column: Column<T>,
  value: unknown,
  onRemoving?: () => void,
): () => void {
  return (): void => {
    onRemoving?.();
    column.setFilterValue(updater(value));
  };
}
