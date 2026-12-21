import styled from "@emotion/styled";
import { Box, ToggleButtonGroup } from "@mui/material";
import { PALETTE } from "../../../../../styles/common/constants/palette";
import { bpDownMd } from "../../../../../styles/common/mixins/breakpoints";

export const StyledBox = styled(Box)`
  margin-bottom: -16px;
  padding: 16px;

  ${bpDownMd} {
    margin-bottom: 0;
  }

  &:empty {
    display: none;
  }
`;

export const StyledToggleButtonGroup = styled(ToggleButtonGroup)`
  .MuiToggleButton-root {
    gap: 4px;
    padding: 6px 16px;
    text-transform: none;

    &.Mui-disabled {
      color: ${PALETTE.INK_LIGHT};
    }
  }
`;
