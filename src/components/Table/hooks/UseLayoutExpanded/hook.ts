import { RowData, Table } from "@tanstack/react-table";
import { useEffect } from "react";
import { ROW_DIRECTION } from "../../common/entities";
import { handleResetExpanded } from "../../components/TableFeatures/RowExpanding/utils";

/**
 * Resets the table's expanded rows when its layout changes: on the way to the vertical layout (mobile cards), every row
 * collapses; on the way to the default layout (desktop rows), the rows go back to their initial expanded state. It
 * follows the row direction, not the cards mounting, so the cards giving way to "No Results" resets nothing. A table
 * with an `onExpandedReset` option, such as the explore table, resets through it, so every entity's expanded rows follow
 * the layout.
 * @param table - Table.
 * @param rowDirection - Row direction of the table's current layout.
 */
export function useLayoutExpanded<T extends RowData>(
  table: Table<T>,
  rowDirection: ROW_DIRECTION,
): void {
  useEffect(() => {
    if (rowDirection === ROW_DIRECTION.VERTICAL) {
      handleResetExpanded(table, true);
      return;
    }
    handleResetExpanded(table);
  }, [rowDirection, table]);
}
