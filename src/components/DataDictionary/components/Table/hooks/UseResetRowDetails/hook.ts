import { RowData, Table } from "@tanstack/react-table";
import { useEffect, useRef } from "react";

/**
 * Closes every disclosed row and the preview when the table's search text or column filters change.
 * Neither feature resets itself when the rows change, unlike TanStack's `expanded`.
 * Compares against the filters last seen, because React also runs the effect again with unchanged filters, for example when it hides and shows the table with `<Activity>`.
 * @param table - Table instance.
 */
export const useResetRowDetails = <T extends RowData>(
  table: Table<T>,
): void => {
  const { columnFilters, globalFilter } = table.getState();
  const filtersRef = useRef({ columnFilters, globalFilter });

  useEffect(() => {
    const filters = filtersRef.current;
    if (
      filters.columnFilters === columnFilters &&
      filters.globalFilter === globalFilter
    )
      return;
    filtersRef.current = { columnFilters, globalFilter };
    // Read the open rows here, not as dependencies, so opening a row doesn't run the effect; skip a change that does nothing.
    const { rowDisclosure } = table.getState();
    // Close every row, including rows the table's initial state opens.
    if (Object.values(rowDisclosure).some(Boolean))
      table.resetRowDisclosure(true);
    // Close the preview as a panel's close button does; the panel keeps the row until its closing transition ends, then resets the preview.
    if (table.getIsRowPreview()) table.toggleRowPreview();
  }, [columnFilters, globalFilter, table]);
};
