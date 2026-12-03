import { Tooltip } from "@mui/material";
import type { JSX } from "react";
import { STATUS_CHIP_PROPS } from "../../../../../../../../../../contracts/cc/StatusChip/constants";
import { StatusChip } from "../../../../../../../../../../contracts/cc/StatusChip/statusChip";
import type { IdentityChipProps } from "./types";
import { stopPropagation } from "./utils";

/**
 * Renders a `StatusChip`, wrapped in a tooltip when the tooltip slot is set.
 * `describeChild` defaults on, making the tooltip the chip's description rather
 * than its accessible name, so the chip keeps its label as its name.
 * The tooltip opens on hover, touch (press and hold) or keyboard focus, but
 * chips aren't focusable by default. If the tooltip carries information shown
 * nowhere else, pass `tabIndex: 0` on the chip so keyboard users can open it.
 * Clicks on a tooltip chip stop at the chip, so presses that open the tooltip
 * on touch devices don't also toggle row expansion.
 * @param props - Identity chip props.
 * @param props.color - Chip colour; defaults to `STATUS_CHIP_PROPS.COLOR.DEFAULT`.
 * @param props.slotProps - Slot props; its `tooltip` wraps the chip in a tooltip.
 * @returns The chip, in a tooltip when one is given.
 */
export const Chip = ({
  color = STATUS_CHIP_PROPS.COLOR.DEFAULT,
  slotProps,
  ...props
}: IdentityChipProps): JSX.Element => {
  const tooltipProps = slotProps?.tooltip;

  // StatusChip is never clickable: onClick only stops propagation, so the chip stays a plain div.
  const chip = (
    <StatusChip
      {...props}
      color={color}
      onClick={tooltipProps ? stopPropagation : undefined}
    />
  );

  if (!tooltipProps) return chip;

  return (
    <Tooltip arrow describeChild {...tooltipProps}>
      {chip}
    </Tooltip>
  );
};
