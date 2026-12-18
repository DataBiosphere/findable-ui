import type { Row, RowData, Table } from "@tanstack/react-table";
import type { RowDisclosureState } from "./types";

/**
 * Returns whether the row's details can be disclosed: never when the table's `enableRowDisclosure` option is false;
 * otherwise the table's `getRowCanDisclose` option decides, or, without it, whether the row has details to show.
 * @param row - Row.
 * @param table - Table.
 * @returns True when the row's details can be disclosed.
 */
export function getCanDisclose<T extends RowData>(
  row: Row<T>,
  table: Table<T>,
): boolean {
  const { enableRowDisclosure, getRowCanDisclose } = table.options;
  if (enableRowDisclosure === false) return false;
  if (getRowCanDisclose) return getRowCanDisclose(row);
  return hasDetails(row);
}

/**
 * Returns whether the row's details are disclosed: never when the table's `enableRowDisclosure` option is false, which
 * leaves the row disclosure state as it is for when the option is turned back on.
 * @param row - Row.
 * @param table - Table.
 * @returns True when row disclosure is on and the row is listed as disclosed in the table's row disclosure state.
 */
export function getIsDisclosed<T extends RowData>(
  row: Row<T>,
  table: Table<T>,
): boolean {
  if (table.options.enableRowDisclosure === false) return false;
  return table.getState().rowDisclosure[row.id] === true;
}

/**
 * Returns whether the row has details to show besides its pinned cell. A grouped row's details are its sub-rows' cells
 * outside the grouped column, so it needs a visible column other than the grouped one. Any other row's details are its
 * other visible cells.
 * @param row - Row.
 * @returns True when the row has details to show.
 */
function hasDetails<T extends RowData>(row: Row<T>): boolean {
  const visibleCells = row.getVisibleCells();
  if (row.getIsGrouped()) {
    return visibleCells.some((cell) => !cell.getIsGrouped());
  }
  return visibleCells.length > 1;
}

/**
 * Discloses or hides the row's details. When the table's `enableMultiRowDisclosure` option is false, disclosing a row
 * hides every other row's details, as TanStack's `enableMultiRowSelection` does for selection.
 * @param row - Row.
 * @param table - Table.
 * @param value - Whether to disclose the row's details; when omitted, the row's current value is flipped.
 */
export function toggleDisclosed<T extends RowData>(
  row: Row<T>,
  table: Table<T>,
  value?: boolean,
): void {
  table.setRowDisclosure((old: RowDisclosureState): RowDisclosureState => {
    const isDisclosed = value ?? old[row.id] !== true;
    if (isDisclosed && table.options.enableMultiRowDisclosure === false) {
      return { [row.id]: true };
    }
    return { ...old, [row.id]: isDisclosed };
  });
}
