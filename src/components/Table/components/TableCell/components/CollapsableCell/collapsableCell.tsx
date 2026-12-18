import { Collapse, IconButton, Typography } from "@mui/material";
import { Cell, flexRender, Row, RowData } from "@tanstack/react-table";
import { JSX, useId } from "react";
import { TYPOGRAPHY_PROPS } from "../../../../../../styles/common/mui/typography";
import { UnfoldMoreIcon } from "../../../../../common/CustomIcon/components/UnfoldMoreIcon/unfoldMoreIcon";
import { getPinnedCellIndex } from "../../../../common/utils";
import {
  CollapsedContents,
  Content,
  PinnedCell,
  TableCell,
} from "./collapsableCell.styles";
import { getToggleLabel } from "./utils";

/**
 * Props for the CollapsableCell component.
 */
export interface CollapsableCellProps<T extends RowData> {
  isDisabled?: boolean;
  /**
   * Zero-based position of the row among the rows being rendered; numbers the
   * toggle's accessible name. Defaults to `row.index`, which is only correct
   * for a flat, unsorted table rendered in full — callers that render a subset,
   * nested rows, or a sorted view should pass their own map index.
   */
  position?: number;
  row: Row<T>;
}

/**
 * Collapsable cell, rendering the row's pinned cell with a toggle that discloses the row's details, and the row's other visible cells in a collapse below it.
 * Whether the details show is the row's row disclosure state; on a table without the `ROW_DISCLOSURE` feature they never show.
 * A grouped row's collapse shows its sub-rows' visible cells instead.
 * Aggregated cells are not shown. Placeholder cells are not shown either, so no sub-row repeats the grouped column.
 * Each shown cell is preceded by its column meta's header when set.
 * @param props - Component props.
 * @param props.isDisabled - Whether the toggle is disabled; defaults to false.
 * @param props.position - Zero-based position of the row among the rendered rows, numbering the toggle's accessible name; defaults to the row's index.
 * @param props.row - TanStack row.
 * @returns The collapsable cell.
 */
export const CollapsableCell = <T extends RowData>({
  isDisabled = false,
  position,
  row,
}: CollapsableCellProps<T>): JSX.Element => {
  const [pinnedCell] = getPinnedCellIndex(row);
  const isDisclosed = row.getIsDisclosed?.() ?? false;
  // Generated per instance: every row renders one of these, so a shared id
  // would leave every toggle in the table pointing at the first row's contents.
  const contentsId = useId();
  return (
    <TableCell isDisclosed={isDisclosed}>
      <PinnedCell>
        {flexRender(pinnedCell.column.columnDef.cell, pinnedCell.getContext())}
        <IconButton
          // Held in both open states, unlike the popup triggers: Collapse
          // keeps its children mounted when closed, so the region is always in
          // the document for aria-controls to reference. Both are omitted while
          // disabled: the row cannot open, so advertising a disclosure state
          // would describe an interaction that is not offered.
          aria-controls={isDisabled ? undefined : contentsId}
          aria-expanded={isDisabled ? undefined : isDisclosed}
          aria-label={getToggleLabel(position ?? row.index)}
          color="ink"
          disabled={isDisabled}
          edge="end"
          onClick={() => row.toggleDisclosed?.()}
          size="large"
        >
          <UnfoldMoreIcon fontSize="small" />
        </IconButton>
      </PinnedCell>
      <Collapse id={contentsId} in={isDisclosed}>
        <CollapsedContents>
          {getRowVisibleCells(row).map((cell) => {
            if (cell.getIsAggregated()) return null; // Display of aggregated cells is currently not supported.
            if (cell.getIsPlaceholder()) return null; // A sub-row's cell in the grouped column; the group's value already shows in the summary.
            if (cell.id === pinnedCell.id) return null; // Shows in the summary. A sub-row's cells never match a grouped row's pinned cell.
            const header = cell.column.columnDef.meta?.header;
            return (
              <Content key={cell.id}>
                {header && (
                  <Typography
                    color={TYPOGRAPHY_PROPS.COLOR.INK_LIGHT}
                    component="div"
                    variant={TYPOGRAPHY_PROPS.VARIANT.BODY_400_2_LINES}
                  >
                    {header}
                  </Typography>
                )}
                {flexRender(cell.column.columnDef.cell, cell.getContext())}
              </Content>
            );
          })}
        </CollapsedContents>
      </Collapse>
    </TableCell>
  );
};

/**
 * Returns row or sub row visible cells.
 * @param row - Row.
 * @returns row or sub row visible cells.
 */
function getRowVisibleCells<T extends RowData>(
  row: Row<T>,
): Cell<T, unknown>[] {
  if (row.getIsGrouped()) {
    return row.subRows.map(({ getVisibleCells }) => getVisibleCells()).flat();
  }
  return row.getVisibleCells();
}
