import styled from "@emotion/styled";
import { Chip } from "@mui/material";
import { FONT } from "../../../styles/common/constants/font";
import { PALETTE } from "../../../styles/common/constants/palette";
import { FILTER_CHIP_STATUS } from "./constants";

// Sets every style the chip draws with, its colours, focus ring and focused background included, so no change to the
// theme's MuiChip can change it. The layout follows the Findable-UI library's filter tag: 8px, the label, a 2px gap, a
// 16px close icon, then 6px, the icon's -2px margin taking 8px of padding to 6px.
export const StyledChip = styled(Chip)`
  background-color: ${PALETTE.PRIMARY_MAIN};
  // MUI's chip radius, a full pill at 24px high, as the Findable-UI library's filter tag and Findable-Contract's
  // cc/FilterChip draw it. Set here rather than left to MUI's base styles, which the theme's MuiChip can override.
  border-radius: 16px;
  color: ${PALETTE.PRIMARY_CONTRAST_TEXT};
  cursor: pointer;
  flex: none;
  font: ${FONT.BODY_SMALL_500};
  gap: 2px;
  height: 24px;
  justify-self: flex-start;
  // With the label's overflow, ellipsis and nowrap, truncates a long label within the chip's container.
  max-width: 100%;
  padding: 0 8px;

  &:focus-visible {
    outline: 2px solid ${PALETTE.PRIMARY_MAIN};
    outline-offset: 2px;
  }

  // As MUI draws a removable primary chip on keyboard focus.
  &.Mui-focusVisible {
    background-color: ${PALETTE.PRIMARY_DARK};
  }

  // A filter the user chose that a fixed filter replaces: the Findable-UI library's neutral filter tag, grey with ink
  // text, also on keyboard focus.
  &[data-status="${FILTER_CHIP_STATUS.NOT_APPLIED}"] {
    background-color: ${PALETTE.SMOKE_DARK};
    color: ${PALETTE.INK_MAIN};

    &.Mui-focusVisible {
      background-color: ${PALETTE.SMOKE_DARK};
    }
  }

  // A fixed filter has no remove action, so no pointer.
  &[data-status="${FILTER_CHIP_STATUS.FIXED}"] {
    cursor: default;
  }

  .MuiChip-label {
    font: ${FONT.BODY_SMALL_500};
    overflow: hidden;
    padding: 0;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .MuiChip-deleteIcon {
    color: inherit;
    cursor: pointer;
    font-size: 16px;
    margin: 0 -2px 0 0;

    // The close icon draws the same when hovered or pressed as at rest.
    &:hover,
    &:active {
      color: inherit;
    }
  }
`;
