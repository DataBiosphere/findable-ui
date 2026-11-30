import { CloseRounded } from "@mui/icons-material";
import type { JSX } from "react";
import { SVG_ICON_PROPS } from "../../../styles/common/mui/svgIcon";
import { CHIP_PROPS } from "../../mui/Chip/constants";
import { StyledChip } from "./criterionChip.styles";
import type { CriterionChipProps } from "./types";

/**
 * A removable criterion, such as an applied filter value, drawn as a grey MUI `Chip` with a white ring and a close
 * icon. Its label can be any node, so "Category: value" fits. It sets every style itself, so a change to the theme's
 * MuiChip can't change how it looks. Its colour, size, variant and delete icon are fixed. `className` and `ref` reach
 * the chip's root, so an app can restyle one chip with `styled(CriterionChip)`.
 * @param props - Criterion chip props.
 * @param props.label - Label, any node.
 * @param props.onClick - Called when the chip is clicked; gives the chip a pointer cursor. Without it, only the close
 * icon has one.
 * @param props.onDelete - Removes the criterion; the chip's close icon calls it, as do the Backspace and Delete keys.
 * @returns The criterion chip.
 */
export const CriterionChip = (props: CriterionChipProps): JSX.Element => (
  <StyledChip
    {...props}
    // After the spread, so neither a passed prop nor a change to the theme's MuiChip defaultProps can change the
    // chip's clickability, colour, delete icon, size or variant. Not clickable, so an `onClick` adds no hover or
    // pressed styles, only a pointer cursor.
    clickable={false}
    color={CHIP_PROPS.COLOR.DEFAULT}
    deleteIcon={<CloseRounded color={SVG_ICON_PROPS.COLOR.INHERIT} />}
    isClickable={Boolean(props.onClick)}
    size={CHIP_PROPS.SIZE.MEDIUM}
    variant={CHIP_PROPS.VARIANT.FILLED}
  />
);
