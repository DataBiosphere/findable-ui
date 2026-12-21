import { TableBody as MTableBody } from "@mui/material";
import { RowData } from "@tanstack/react-table";
import { JSX } from "react";
import { CollapsableRows } from "../../../../../Detail/components/Table/components/TableRows/components/CollapsableRows/collapsableRows";
import { ROW_DIRECTION } from "../../../../../Table/common/entities";
import { isRowPreviewMode } from "../../utils";
import { PreviewRows } from "../PreviewRows/previewRows";
import { TableRows } from "../TableRows/tableRows";
import { TableBodyProps } from "./types";

/**
 * Data dictionary table body. From `sm` up it renders rows that open their details on click.
 * Below `sm` it renders rows with a chevron that previews the row when the table previews rows,
 * and cards that disclose the row's details otherwise.
 * @param props - Component props.
 * @param props.rowDirection - Row direction; vertical below `sm`.
 * @param props.rows - Rows to render.
 * @param props.table - Table instance.
 * @returns The table body.
 */
export const TableBody = <T extends RowData>({
  rowDirection,
  rows,
  table,
}: TableBodyProps<T>): JSX.Element => {
  return (
    <MTableBody>
      {rowDirection === ROW_DIRECTION.DEFAULT ? (
        <TableRows rows={rows} table={table} />
      ) : isRowPreviewMode(table) ? (
        <PreviewRows rows={rows} />
      ) : (
        <CollapsableRows rows={rows} tableInstance={table} />
      )}
    </MTableBody>
  );
};
