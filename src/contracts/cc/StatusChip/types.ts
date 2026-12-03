import type { ChipProps } from "@mui/material";
import type { STATUS_CHIP_PROPS } from "./constants";

/**
 * A `StatusChip` colour, one of `STATUS_CHIP_PROPS.COLOR`.
 */
export type StatusChipColor =
  (typeof STATUS_CHIP_PROPS.COLOR)[keyof typeof STATUS_CHIP_PROPS.COLOR];

/**
 * The MUI `Chip` props a status chip takes: `className`, `label`, `onClick`, `ref` and `tabIndex`, with a required
 * `color` from `STATUS_CHIP_PROPS.COLOR`. A status is a label, not a control, so it takes no `onDelete`, `icon` or
 * `avatar`, and `StatusChip` fixes its clickability, size and variant. `tabIndex` lets keyboard users reach a status
 * chip with a tooltip. `onClick` only lets its caller handle a click, such as stopping it reaching a clickable row: the
 * chip stays a div with no role, keyboards can't activate it, and it shows no hover styles, so use a Button for an
 * action.
 */
export interface StatusChipProps extends Pick<
  ChipProps,
  "className" | "label" | "onClick" | "ref" | "tabIndex"
> {
  color: StatusChipColor;
}
