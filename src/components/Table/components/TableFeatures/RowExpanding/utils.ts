import { Row, RowData, Table } from "@tanstack/react-table";

/**
 * Resets the expanded rows of the table.
 * - When the table has an `onExpandedReset` option, it is called instead, e.g. to reset explore state's expanded rows for
 * every entity.
 * - Otherwise, the table's expanded rows are reset, as TanStack's `resetExpanded` does.
 * @param table - Table.
 * @param defaultState - When true, resets to no expanded rows; otherwise to the initial expanded rows.
 */
export function handleResetExpanded<T extends RowData>(
  table: Table<T>,
  defaultState?: boolean,
): void {
  if (table.options.onExpandedReset) {
    table.options.onExpandedReset(defaultState);
    return;
  }
  table.resetExpanded(defaultState);
}

/**
 * Handles toggling the expanded state of a row.
 * Rows can not be expanded if:
 * - the row can not be expanded.
 * - the row is grouped (expanded rows are not supported on grouped rows).
 * - the user is selecting text.
 * @param row - Row.
 */
export function handleToggleExpanded<T extends RowData>(row: Row<T>): void {
  const { getCanExpand, getIsGrouped, toggleExpanded } = row;

  // Row can not be expanded.
  if (!getCanExpand()) return;

  // Row is grouped - row expansion not supported on a grouped row.
  if (getIsGrouped()) return;

  // User is selecting text - do not toggle row expanded state.
  if (window.getSelection()?.toString()) return;

  // Toggle row expanded state.
  toggleExpanded();
}
