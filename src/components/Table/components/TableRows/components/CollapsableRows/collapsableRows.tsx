import { Row, RowData, Table } from "@tanstack/react-table";
import { Fragment, JSX } from "react";
import type { TableVirtualizer } from "../../../../hooks/UseVirtualization/types";
import { CollapsableTableRow } from "../../../TableRow/components/CollapsableTableRow/collapsableTableRow";
import { getRowIndexes } from "../../utils";
import { getSubRowSelectionSignature } from "./utils";

/**
 * Props for the CollapsableRows component.
 */
export interface CollapsableRowsProps<T extends RowData> {
  rows: Row<T>[];
  tableInstance: Table<T>;
  virtualizer: TableVirtualizer | undefined;
}

/**
 * Collapsable rows for the virtualizer's current virtual items, or every row when the table doesn't virtualize its rows. When grouping is applied, sub-rows are not rendered.
 * @param props - Component props.
 * @param props.rows - Rows.
 * @param props.tableInstance - TanStack table instance.
 * @param props.virtualizer - Row virtualizer; undefined when the table doesn't virtualize its rows.
 * @returns The collapsable rows.
 */
export const CollapsableRows = <T extends RowData>({
  rows,
  tableInstance,
  virtualizer,
}: CollapsableRowsProps<T>): JSX.Element => {
  const { grouping } = tableInstance.getState();
  return (
    <Fragment>
      {getRowIndexes(rows, virtualizer).map((rowIndex) => {
        const row = rows[rowIndex] as Row<T>;
        if (grouping.length > 0 && row.depth > 0) return null; // TODO(cc) hide sub rows -- sub-rows are within collapsed content -- UI TBD.
        return (
          <CollapsableTableRow
            key={row.id}
            cells={row.getVisibleCells()}
            isDisabled={!row.getCanDisclose()}
            isDisclosed={row.getIsDisclosed()}
            isPreview={row.getIsPreview()}
            isSelected={row.getIsSelected()}
            measureElement={virtualizer?.measureElement}
            row={row}
            rowIndex={rowIndex}
            subRowSelectionSignature={getSubRowSelectionSignature(row)}
          />
        );
      })}
    </Fragment>
  );
};
