import { KeyboardArrowRightRounded } from "@mui/icons-material";
import { IconButton } from "@mui/material";
import { flexRender, RowData } from "@tanstack/react-table";
import { Fragment, JSX } from "react";
import { getPinnedCellIndex } from "../../../../../Table/common/utils";
import {
  PinnedCell,
  TableCell,
} from "../../../../../Table/components/TableCell/components/CollapsableCell/collapsableCell.styles";
import { getToggleLabel } from "../../../../../Table/components/TableCell/components/CollapsableCell/utils";
import { StyledTableRow } from "../../../../../Table/components/TableRow/tableRow.styles";
import { PreviewRowsProps } from "./types";

/**
 * Data dictionary rows for viewports below `sm`, when the table previews rows.
 * Each row shows its pinned cell and a chevron that previews the row; the row's other cells show in the app's preview, not in the row.
 * @param props - Component props.
 * @param props.rows - Rows to render.
 * @returns The preview rows.
 */
export const PreviewRows = <T extends RowData>({
  rows,
}: PreviewRowsProps<T>): JSX.Element => {
  return (
    <Fragment>
      {rows.map((row, position) => {
        const [pinnedCell] = getPinnedCellIndex(row);
        return (
          <StyledTableRow
            key={row.id}
            id={row.id}
            isPreview={row.getIsPreview()}
            isSelected={row.getIsSelected()}
          >
            <TableCell isDisclosed={false}>
              <PinnedCell>
                {flexRender(
                  pinnedCell.column.columnDef.cell,
                  pinnedCell.getContext(),
                )}
                <IconButton
                  aria-expanded={row.getIsPreview()}
                  aria-label={getToggleLabel(position)}
                  color="ink"
                  edge="end"
                  onClick={() => row.togglePreview()}
                  size="large"
                >
                  <KeyboardArrowRightRounded fontSize="small" />
                </IconButton>
              </PinnedCell>
            </TableCell>
          </StyledTableRow>
        );
      })}
    </Fragment>
  );
};
