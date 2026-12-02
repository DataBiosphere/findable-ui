import type { JSX } from "react";
import { StatusChip } from "../../../../../../contracts/cc/StatusChip/statusChip";
import type { StatusChipCellProps } from "./types";

/**
 * Status chip cell, rendering a `StatusChip` from the cell value's status chip props.
 * @param props - Component props, the cell value getter plus a class name; a TanStack cell context satisfies them.
 * @param props.className - Class name applied to the chip.
 * @param props.getValue - Function returning the cell value, the status chip props, or null for a row with no status.
 * @returns The status chip, or null when the row has no status.
 */
export const StatusChipCell = ({
  className,
  getValue,
}: StatusChipCellProps): JSX.Element | null => {
  const props = getValue();
  if (!props) return null;
  // The cell's class goes last, so it wins over a `className` an untyped or wider getter value still carries.
  return <StatusChip {...props} className={className} />;
};
