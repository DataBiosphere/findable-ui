import styled from "@emotion/styled";
import { Chip } from "@mui/material";
import { FONT } from "../../../styles/common/constants/font";
import { PALETTE } from "../../../styles/common/constants/palette";

// Sets every style the chip draws with, its colours, focus ring and focused background included, so no change to the
// theme's MuiChip can change it. The layout follows the Findable-UI library's filter tag: 8px, the label, a 2px gap, a
// 16px close icon, then 6px, the icon's -2px margin taking 8px of padding to 6px.
export const StyledChip = styled(Chip)`
  background-color: ${PALETTE.PRIMARY_MAIN};
  color: ${PALETTE.PRIMARY_CONTRAST_TEXT};
  cursor: pointer;
  flex: none;
  font: ${FONT.BODY_SMALL_500};
  gap: 2px;
  height: 24px;
  justify-self: flex-start;
  padding: 0 8px;

  &:focus-visible {
    outline: 2px solid ${PALETTE.PRIMARY_MAIN};
    outline-offset: 2px;
  }

  // As MUI draws a removable primary chip on keyboard focus.
  &.Mui-focusVisible {
    background-color: ${PALETTE.PRIMARY_DARK};
  }

  .MuiChip-label {
    font: ${FONT.BODY_SMALL_500};
    padding: 0;
  }

  .MuiChip-deleteIcon {
    color: inherit;
    cursor: pointer;
    font-size: 16px;
    margin: 0 -2px 0 0;

    &:hover {
      color: inherit;
    }
  }
`;
