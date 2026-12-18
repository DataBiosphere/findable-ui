import { Row, RowData, Table } from "@tanstack/react-table";
import { Fragment, JSX } from "react";
import type { TableVirtualizer } from "../../../../hooks/UseVirtualization/types";
import { CollapsableTableRow } from "../../../TableRow/components/CollapsableTableRow/collapsableTableRow";
import { getSubRowSelectionSignature } from "./utils";

/**
 * Props for the CollapsableRows component.
 */
export interface CollapsableRowsProps<T extends RowData> {
  rows: Row<T>[];
  tableInstance: Table<T>;
  virtualizer: TableVirtualizer;
}

/**
 * Collapsable rows for the virtualizer's current virtual items. When grouping is applied, sub-rows are not rendered.
 * @param props - Component props.
 * @param props.rows - Rows to virtualize.
 * @param props.tableInstance - TanStack table instance.
 * @param props.virtualizer - Row virtualizer.
 * @returns The collapsable rows.
 */
export const CollapsableRows = <T extends RowData>({
  rows,
  tableInstance,
  virtualizer,
}: CollapsableRowsProps<T>): JSX.Element => {
  const { grouping } = tableInstance.getState();
  const virtualItems = virtualizer.getVirtualItems();
  return (
    <Fragment>
      {virtualItems.map((virtualRow) => {
        const rowIndex = virtualRow.index;
        const row = rows[rowIndex] as Row<T>;
        if (grouping.length > 0 && row.depth > 0) return null; // TODO(cc) hide sub rows -- sub-rows are within collapsed content -- UI TBD.
        return (
          <CollapsableTableRow
            key={row.id}
            cells={row.getVisibleCells()}
            isDisabled={!(row.getCanDisclose?.() ?? false)}
            isDisclosed={row.getIsDisclosed?.() ?? false}
            isPreview={row.getIsPreview()}
            isSelected={row.getIsSelected()}
            measureElement={virtualizer.measureElement}
            row={row}
            rowIndex={rowIndex}
            subRowSelectionSignature={getSubRowSelectionSignature(row)}
          />
        );
      })}
    </Fragment>
  );
};
