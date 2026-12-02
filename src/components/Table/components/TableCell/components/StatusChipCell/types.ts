import type { StatusChipProps } from "../../../../../../contracts/cc/StatusChip/types";
import type { BaseComponentProps, CellValueProps } from "../../../../../types";

/**
 * Props for the status chip cell: a class name, and a cell value getter that returns the status chip's props, or null
 * for a row with no status. A TanStack cell context satisfies them. The getter's props leave out `className`, so the
 * cell's class always reaches the chip.
 */
export type StatusChipCellProps = BaseComponentProps &
  CellValueProps<Omit<StatusChipProps, "className"> | null>;
