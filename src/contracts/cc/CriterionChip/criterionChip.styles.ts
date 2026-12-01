import styled from "@emotion/styled";
import { Chip } from "@mui/material";
import { FONT } from "../../../styles/common/constants/font";
import { PALETTE } from "../../../styles/common/constants/palette";
import type { StyledChipProps } from "./types";

// Sets every style the chip draws with, its focus ring and focused background included, so no change to the theme's
// MuiChip can change it. The layout follows the Findable-UI library's Tag (node 8578:832): 8px, the label, an 8px gap, a
// 16px close icon, then 4px, the icon's -4px margin taking 8px of padding to 4px.
export const StyledChip = styled(Chip, {
  shouldForwardProp: (prop) => prop !== "isClickable",
})<StyledChipProps>`
  background-color: ${PALETTE.SMOKE_MAIN};
  border-radius: 4px;
  box-shadow: 0 0 0 2px ${PALETTE.COMMON_WHITE};
  color: ${PALETTE.INK_MAIN};
  cursor: ${({ isClickable }): string => (isClickable ? "pointer" : "default")};
  flex: none;
  font: ${FONT.BODY_SMALL_400};
  gap: 8px;
  height: 24px;
  justify-self: flex-start;
  padding: 0 8px;

  &:focus-visible {
    outline: 2px solid ${PALETTE.PRIMARY_MAIN};
    outline-offset: 2px;
  }

  // In place of MUI's focusVisible background for a removable chip, which comes from the theme's palette.action.
  &.Mui-focusVisible {
    background-color: ${PALETTE.SMOKE_MAIN};
  }

  .MuiChip-label {
    font: ${FONT.BODY_SMALL_400};
    padding: 0;
  }

  .MuiChip-deleteIcon {
    color: inherit;
    cursor: pointer;
    font-size: 16px;
    margin: 0 -4px 0 0;

    &:hover {
      color: inherit;
    }
  }
`;
