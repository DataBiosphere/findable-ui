import { TableCell } from "@mui/material";
import { flexRender, RowData } from "@tanstack/react-table";
import { Fragment, JSX } from "react";
import {
  getTableCellAlign,
  getTableCellPadding,
} from "../../../../../Table/components/TableCell/common/utils";
import { StyledTableRow } from "../../../../../Table/components/TableRow/tableRow.styles";
import { getCanOpenRowDetails, toggleRowDetails } from "../../utils";
import { TableRowsProps } from "./types";

/**
 * Data dictionary rows for viewports from `sm` up. Clicking a row opens or closes its details:
 * by preview when the table previews rows, and by disclosure otherwise.
 * Placeholder cells, the leaf rows' cells in the grouped column, are not shown.
 * @param props - Component props.
 * @param props.rows - Rows to render.
 * @param props.table - Table instance.
 * @returns The table rows.
 */
export const TableRows = <T extends RowData>({
  rows,
  table,
}: TableRowsProps<T>): JSX.Element => {
  return (
    <Fragment>
      {rows.map((row) => (
        <StyledTableRow
          key={row.id}
          id={row.id}
          canExpand={getCanOpenRowDetails(row, table)}
          canSelect={row.getCanSelect()}
          isExpanded={row.getIsDisclosed()}
          isPreview={row.getIsPreview()}
          isSelected={row.getIsSelected()}
          onClick={() => toggleRowDetails(row, table)}
        >
          {row.getVisibleCells().map((cell) => {
            if (cell.getIsPlaceholder()) return null; // A leaf row's cell in the grouped column; the class shows above the table.
            return (
              <TableCell
                key={cell.id}
                align={getTableCellAlign(cell.column)}
                padding={getTableCellPadding(cell.column.id)}
              >
                {flexRender(cell.column.columnDef.cell, cell.getContext())}
              </TableCell>
            );
          })}
        </StyledTableRow>
      ))}
    </Fragment>
  );
};
