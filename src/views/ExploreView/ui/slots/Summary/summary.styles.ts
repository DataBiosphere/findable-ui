import styled from "@emotion/styled";
import { Grid } from "@mui/material";
import { Dot } from "../../../../../components/common/Dot/dot";
import { bpDown1024 } from "../../../../../styles/common/mixins/breakpoints";

export const StyledGrid = styled(Grid)`
  display: grid;
  gap: 4px;
  grid-auto-flow: column;
  max-width: fit-content;
  padding: 12px 16px;

  ${bpDown1024} {
    display: none;
  }
`;

export const StyledDot = styled(Dot)`
  margin: 0 4px;
`;
