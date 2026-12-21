import { CellContext, ColumnDef, RowData } from "@tanstack/react-table";
import { ComponentProps, JSX } from "react";
import { COLUMN_IDENTIFIER } from "../../../../../Table/common/columnIdentifier";
import { IdentityCell } from "../../../../../Table/components/TableCell/components/IdentityCell/identityCell";
import { Table } from "../../table";
import { DEFAULT_DATA, DEFAULT_TABLE_ARGS } from "../args";

// A chip wider than a phone screen, on one row only: on a phone, the table stays the screen's width, and the chip ends in an ellipsis.
const LONG_CHIP_LABEL = "Consent: DS-ASTHMA-IRB-PUB-NPU-MDS-GSO-RD";
const LONG_CHIP_STUDY_NAME =
  DEFAULT_DATA.STUDY_NAME.CARDIOVASCULAR_DISEASE_STUDY;

/**
 * Pins the study name column and renders it as an identity cell, so the study name and its chip sit beside the
 * expand button on a phone.
 * @param column - Column definition.
 * @returns The column definition, pinned and rendered as an identity cell when it is the study name column.
 */
function pinStudyName(column: ColumnDef<RowData>): ColumnDef<RowData> {
  if (column.id !== "studyName") return column;
  return { ...column, cell: renderStudyIdentity, meta: { columnPinned: true } };
}

/**
 * Renders a study name as an identity cell, with a chip wider than a phone screen on one study.
 * @param ctx - Cell context.
 * @returns The identity cell.
 */
function renderStudyIdentity(ctx: CellContext<RowData, unknown>): JSX.Element {
  const studyName = String(ctx.getValue());
  return (
    <IdentityCell
      chips={
        studyName === LONG_CHIP_STUDY_NAME ? [{ label: LONG_CHIP_LABEL }] : []
      }
      title={{ label: studyName, url: "" }}
    />
  );
}

export const LONG_CHIP_TABLE_ARGS: ComponentProps<typeof Table> = {
  ...DEFAULT_TABLE_ARGS,
  columns: DEFAULT_TABLE_ARGS.columns.map(pinStudyName),
  tableOptions: {
    initialState: {
      columnVisibility: { [COLUMN_IDENTIFIER.ROW_POSITION]: false },
    },
  },
};
