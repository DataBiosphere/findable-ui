import { CloseRounded } from "@mui/icons-material";
import { Fragment, type JSX } from "react";
import { StyledVisuallyHidden } from "../../../components/common/VisuallyHidden/visuallyHidden.styles";
import { SVG_ICON_PROPS } from "../../../styles/common/mui/svgIcon";
import { CHIP_PROPS } from "../../mui/Chip/constants";
import { StyledChip } from "./criterionChip.styles";
import type { CriterionChipProps } from "./types";

/**
 * A removable filter criterion, such as an applied filter value, drawn as a grey MUI `Chip` with a white ring and a
 * close icon. Clicking the chip or its close icon, or pressing Enter or Space on the focused chip, removes the
 * criterion, as do the Backspace and Delete keys. Its accessible name is "Remove filter: " and the label, from visually
 * hidden text before the label, so a screen reader says what activating it does; the visible label is unchanged. Its
 * label can be any node, so "Category: value" fits. It sets every style itself, so a change to the theme's MuiChip
 * can't change how it looks. Its colour, size, variant and delete icon are fixed. `className` and `ref` reach the
 * chip's root, so a tooltip can anchor to it and an app can restyle one chip with `styled(CriterionChip)`. A MUI
 * `Tooltip` around it needs `describeChild`: without it, a text title becomes the chip's `aria-label`, which replaces
 * "Remove filter: " and the label.
 * @param props - Criterion chip props.
 * @param props.label - Label, any node.
 * @param props.onClick - Removes the criterion when the chip is clicked, or Enter or Space is pressed on it.
 * @param props.onDelete - Removes the criterion; the chip's close icon calls it, as do the Backspace and Delete keys.
 * @returns The criterion chip.
 */
export const CriterionChip = ({
  label,
  ...props
}: CriterionChipProps): JSX.Element => (
  <StyledChip
    {...props}
    // After the spread, so neither a passed prop nor a change to the theme's MuiChip defaultProps can change the
    // chip's clickability, colour, delete icon, size or variant. Not clickable, so an `onClick` adds no hover or
    // pressed styles; its styles set the pointer cursor.
    clickable={false}
    color={CHIP_PROPS.COLOR.DEFAULT}
    deleteIcon={<CloseRounded color={SVG_ICON_PROPS.COLOR.INHERIT} />}
    label={
      <Fragment>
        <StyledVisuallyHidden>Remove filter: </StyledVisuallyHidden>
        {label}
      </Fragment>
    }
    size={CHIP_PROPS.SIZE.MEDIUM}
    variant={CHIP_PROPS.VARIANT.FILLED}
  />
);
