import { Row, RowData, Table } from "@tanstack/react-table";
import { useState } from "react";
import { getRowPreviewRow } from "../../features/RowPreview/utils";

/**
 * Returns the table's row selected for preview, and keeps it while the preview closes, so a panel such as a drawer
 * still shows the row as it slides out after a filter, a search or new data has removed the row from the table.
 * The kept row lasts as long as the component that calls the hook, and is dropped when the row preview resets, as
 * `RowDrawer` does once it has transitioned out. A panel that reads `table.getRowPreviewRow()` instead gets no row once
 * the table no longer has it.
 * The returned row may not be in the table's row model, so look nothing up in the row model by its id.
 * The table's data records must keep their identity between renders, as TanStack Table requires: the hook keeps a new
 * row when its record changes.
 * @param table - Table with the row preview feature.
 * @returns row selected for preview, or undefined when no row is selected for preview.
 */
export const useRowPreviewRow = <T extends RowData>(
  table: Table<T>,
): Row<T> | undefined => {
  const [keptRow, setKeptRow] = useState<Row<T>>();
  const row = getRowPreviewRow(table, keptRow);
  // Keep the row from this render for the next one; React re-renders this component at once, before its children.
  // The id and record, not the row object, decide: a row model rebuilt from the same records gives new row objects.
  if (row?.id !== keptRow?.id || row?.original !== keptRow?.original)
    setKeptRow(row);
  return row;
};
