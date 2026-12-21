import { Row, RowData } from "@tanstack/react-table";
import { Fragment, JSX } from "react";
import type { TableVirtualizer } from "../../hooks/UseVirtualization/types";
import { VirtualizedTableRow } from "../TableRow/components/VirtualizedTableRow/virtualizedTableRow";
import { getRowIndexes } from "./utils";

/**
 * Props for the TableRows component.
 */
export interface TableRowsProps<T extends RowData> {
  rows: Row<T>[];
  virtualizer: TableVirtualizer | undefined;
}

/**
 * Table rows for the virtualizer's current virtual items, or every row when the table doesn't virtualize its rows.
 * @param props - Component props.
 * @param props.rows - Rows.
 * @param props.virtualizer - Row virtualizer; undefined when the table doesn't virtualize its rows.
 * @returns The table rows.
 */
export const TableRows = <T extends RowData>({
  rows,
  virtualizer,
}: TableRowsProps<T>): JSX.Element => {
  return (
    <Fragment>
      {getRowIndexes(rows, virtualizer).map((rowIndex) => {
        const row = rows[rowIndex] as Row<T>;
        return (
          <VirtualizedTableRow
            key={row.id}
            canExpand={row.getCanExpand()}
            canSelect={row.getCanSelect()}
            cells={row.getVisibleCells()}
            isAllSubRowsSelected={row.getIsAllSubRowsSelected()}
            isExpanded={row.getIsExpanded()}
            isGrouped={row.getIsGrouped()}
            isPreview={row.getIsPreview()}
            isSelected={row.getIsSelected()}
            isSomeSelected={row.getIsSomeSelected()}
            measureElement={virtualizer?.measureElement}
            row={row}
            rowIndex={rowIndex}
          />
        );
      })}
    </Fragment>
  );
};
