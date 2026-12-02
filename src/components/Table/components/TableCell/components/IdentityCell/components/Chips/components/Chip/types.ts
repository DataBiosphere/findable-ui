import type { TooltipProps } from "@mui/material";
import type {
  StatusChipColor,
  StatusChipProps,
} from "../../../../../../../../../../contracts/cc/StatusChip/types";

/**
 * Props for one identity chip, drawn as a `StatusChip`: its `className`, `label` and `tabIndex`, an optional `color`
 * from `STATUS_CHIP_PROPS.COLOR` (default `default`), and a `tooltip` slot. Identity chips are not interactive. When
 * the tooltip slot is set, the chip renders inside a tooltip, which opens on hover, touch (press and hold) or keyboard
 * focus; chips aren't focusable by default, so if the tooltip carries information shown nowhere else, pass
 * `tabIndex: 0` so keyboard users can open it.
 */
export interface IdentityChipProps extends Pick<
  StatusChipProps,
  "className" | "label" | "tabIndex"
> {
  color?: StatusChipColor;
  slotProps?: IdentityChipSlotProps;
}

/**
 * An identity chip's slot props: its `tooltip`.
 */
export interface IdentityChipSlotProps {
  tooltip?: Omit<TooltipProps, "children">;
}
