import { CloseRounded } from "@mui/icons-material";
import { Fragment, type JSX } from "react";
import { StyledVisuallyHidden } from "../../../components/common/VisuallyHidden/visuallyHidden.styles";
import { SVG_ICON_PROPS } from "../../../styles/common/mui/svgIcon";
import { CHIP_PROPS } from "../../mui/Chip/constants";
import { FILTER_CHIP_STATUS } from "./constants";
import { StyledChip } from "./filterChip.styles";
import type { FilterChipProps } from "./types";

/**
 * A selected filter, drawn as a primary MUI `Chip` with a close icon. Clicking the chip or its close icon, or pressing
 * Enter or Space on the focused chip, removes the filter, as do the Backspace and Delete keys. Its accessible name is
 * "Remove filter: " and the label, from visually hidden text before the label, so a screen reader says what activating
 * it does; the visible label is unchanged. It sets every style itself, so a change to the theme's MuiChip can't change
 * how it looks. Its colour, size, variant and delete icon are fixed. `className` and `ref` reach the chip's root, so a
 * tooltip can anchor to it and an app can restyle one chip with `styled(FilterChip)`. A MUI `Tooltip` around it needs
 * `describeChild`: without it, a text title becomes the chip's `aria-label`, which replaces "Remove filter: " and the
 * label.
 * `status` sets two other forms, styled through the chip's `data-status` attribute. `NOT_APPLIED`: a filter that a fixed filter replaces, drawn grey and still removable.
 * `FIXED`: a filter the list is always limited to, with no close icon, no remove action, no pointer and no "Remove
 * filter: " text, so it isn't focusable.
 * @param props - Filter chip props.
 * @param props.label - Label, any node.
 * @param props.onClick - Removes the filter when the chip is clicked, or Enter or Space is pressed on it.
 * @param props.onDelete - Removes the filter; the chip's close icon calls it, as do the Backspace and Delete keys.
 * @param props.status - Status: applied (the default), not applied or fixed.
 * @returns The filter chip.
 */
export const FilterChip = ({
  label,
  status = FILTER_CHIP_STATUS.APPLIED,
  ...props
}: FilterChipProps): JSX.Element => (
  <StyledChip
    {...props}
    // After the spread, so neither a passed prop nor a change to the theme's MuiChip defaultProps can change the
    // chip's clickability, colour, delete icon, size or variant. Not clickable, so its `onClick` adds no hover or
    // pressed styles; its styles set the pointer cursor, and its colours too, so the theme's can't change them.
    clickable={false}
    color={CHIP_PROPS.COLOR.PRIMARY}
    data-status={status}
    // MUI draws the delete icon only with `onDelete`, which a fixed chip doesn't take, so a fixed chip has no icon.
    deleteIcon={<CloseRounded color={SVG_ICON_PROPS.COLOR.INHERIT} />}
    label={
      <Fragment>
        {status !== FILTER_CHIP_STATUS.FIXED && (
          <StyledVisuallyHidden>Remove filter: </StyledVisuallyHidden>
        )}
        {label}
      </Fragment>
    }
    size={CHIP_PROPS.SIZE.MEDIUM}
    variant={CHIP_PROPS.VARIANT.FILLED}
  />
);
