import { Row, RowData, Table } from "@tanstack/react-table";

/**
 * Throws when the table has no `getRowId`: a row preview keeps its row by id while it closes, so each row's id must
 * name its record, not its index in the data, which new data gives to another record.
 * @param table - Table.
 */
export function assertRowPreviewRowId<T extends RowData>(
  table: Table<T>,
): void {
  if (table.options.getRowId) return;
  throw new Error(
    "ROW_PREVIEW requires the table option getRowId, so that a previewed row keeps its id.",
  );
}

/**
 * Returns true if the row is selected for preview.
 * @param row - Row.
 * @param table - Table.
 * @returns true if the row is selected for preview.
 */
export function getIsPreview<T extends RowData>(
  row: Row<T>,
  table: Table<T>,
): boolean {
  const keyValue = getRowPreviewKeyValue(table);
  if (!keyValue) return false;
  const [key, value] = keyValue;
  if (!value) return false;
  return key === row.id;
}

/**
 * Returns true if any row is selected for preview.
 * @param table - Table.
 * @returns true if any row is selected for preview.
 */
export function getIsRowPreview<T extends RowData>(table: Table<T>): boolean {
  const keyValue = getRowPreviewKeyValue(table);
  if (!keyValue) return false;
  const [, value] = keyValue;
  return value;
}

/**
 * Returns the row selected for preview, including while the preview closes, so a closing panel can still show it.
 * Returns the table's row, or the kept row when a filter, search or new data has removed the row from the table's rows.
 * The kept row counts only when it has the previewed id; the table's `getRowId` keeps that id for the same record.
 * The kept row may not be in the table's row model, so look nothing up in the row model by its id.
 * @param table - Table.
 * @param keptRow - The row this function last returned for the table, if any.
 * @returns row selected for preview, or undefined when no row is selected for preview.
 */
export function getRowPreviewRow<T extends RowData>(
  table: Table<T>,
  keptRow?: Row<T>,
): Row<T> | undefined {
  const keyValue = getRowPreviewKeyValue(table);
  if (!keyValue) return;
  const [key] = keyValue;
  const kept = keptRow?.id === key ? keptRow : undefined;
  return table.getRowModel().rowsById[key] ?? kept;
}

/**
 * Returns the key, value tuple of the row selected for preview.
 * @param table - Table.
 * @returns row preview key, value tuple.
 */
function getRowPreviewKeyValue<T extends RowData>(
  table: Table<T>,
): [string, boolean] | undefined {
  const { getState } = table;
  const { rowPreview } = getState();
  if (!rowPreview) return;
  const [[key, value]] = Object.entries(rowPreview);
  return [key, value];
}

/**
 * Toggles the preview state of the row.
 * If the row is already selected for preview, the preview state is toggled off.
 * If the row is not selected for preview, the preview state is updated.
 * @param row - Row.
 * @param table - Table.
 */
export function togglePreview<T extends RowData>(
  row: Row<T>,
  table: Table<T>,
): void {
  if (row.getIsPreview()) {
    table.toggleRowPreview();
    return;
  }
  table.setRowPreview({ [row.id]: true });
}

/**
 * Toggles the preview state of any row selected for preview.
 * @param table - Table.
 */
export function toggleRowPreview<T extends RowData>(table: Table<T>): void {
  const keyValue = getRowPreviewKeyValue(table);
  if (!keyValue) {
    return;
  }
  const [key, value] = keyValue;
  table.setRowPreview({ [key]: !value });
}
