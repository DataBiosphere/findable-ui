import type { RowData, Table } from "@tanstack/react-table";
import type { GetFocusFallback } from "../../../../../../hooks/useFocusAfterRemoval/types";
import type { ColumnFilterButtons } from "../../types";

/**
 * Returns a function that gets a column's filter button from the map, for focus once no tag is left.
 * @param buttons - Column filter buttons by column id, or null outside a `ColumnFilterButtonsProvider`.
 * @param columnId - Id of the column, or undefined when there is none.
 * @returns The function getting the column's filter button, or null when there is none.
 */
export function getButtonFallback(
  buttons: ColumnFilterButtons | null,
  columnId: string | undefined,
): GetFocusFallback {
  return () => (columnId && buttons?.get(columnId)) || null;
}

/**
 * Returns the function "Clear all" invokes: it tells `useFocusAfterRemoval` every tag is about to go, with the first
 * filterable column's button as where focus goes, then resets the column filters.
 * @param table - TanStack table instance.
 * @param buttons - Column filter buttons by column id, or null outside a `ColumnFilterButtonsProvider`.
 * @param onRemoving - `useFocusAfterRemoval`'s function to call just before a removal.
 * @returns The "Clear all" click handler.
 */
export function getClearAllHandler<T extends RowData>(
  table: Table<T>,
  buttons: ColumnFilterButtons | null,
  onRemoving: (getFallback: GetFocusFallback) => void,
): () => void {
  return (): void => {
    const firstColumn = table
      .getAllColumns()
      .find((column) => column.getCanFilter());
    onRemoving(getButtonFallback(buttons, firstColumn?.id));
    table.resetColumnFilters(true);
  };
}

/**
 * Returns the function a column's tags invoke just before removing a value: it tells `useFocusAfterRemoval` a chip is
 * about to go, with the column's filter button as where focus goes once no chip is left.
 * @param buttons - Column filter buttons by column id, or null outside a `ColumnFilterButtonsProvider`.
 * @param columnId - Id of the tags' column.
 * @param onRemoving - `useFocusAfterRemoval`'s function to call just before a removal.
 * @returns The function to invoke before a removal.
 */
export function getTagRemovingHandler(
  buttons: ColumnFilterButtons | null,
  columnId: string,
  onRemoving: (getFallback: GetFocusFallback) => void,
): () => void {
  return (): void => onRemoving(getButtonFallback(buttons, columnId));
}
