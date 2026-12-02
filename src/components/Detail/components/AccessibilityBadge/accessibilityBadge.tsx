import { Fade as MFade, FadeProps as MFadeProps } from "@mui/material";
import { JSX } from "react";
import { StatusChip } from "../../../../contracts/cc/StatusChip/statusChip";
import type { StatusChipProps } from "../../../../contracts/cc/StatusChip/types";

const DEFAULT_FADE_PROPS: Partial<MFadeProps> = {
  appear: false,
  in: true,
};

/**
 * Props for the AccessibilityBadge component.
 */
export interface AccessibilityBadgeProps {
  badgeProps: Pick<StatusChipProps, "color" | "label">;
  className?: string;
  fadeProps?: Partial<Omit<MFadeProps, "children">>;
}

/**
 * Status chip for the entity's accessibility, inside a fade transition.
 * @param props - Component props.
 * @param props.badgeProps - The status chip's colour, one of `STATUS_CHIP_PROPS.COLOR`, and label.
 * @param props.className - Class name applied to the chip's root.
 * @param props.fadeProps - Props for the fade. Defaults to shown, without a transition on first render.
 * @returns The accessibility badge.
 */
export const AccessibilityBadge = ({
  badgeProps,
  className,
  fadeProps = DEFAULT_FADE_PROPS,
}: AccessibilityBadgeProps): JSX.Element => {
  return (
    <MFade {...fadeProps}>
      <StatusChip className={className} {...badgeProps} />
    </MFade>
  );
};
