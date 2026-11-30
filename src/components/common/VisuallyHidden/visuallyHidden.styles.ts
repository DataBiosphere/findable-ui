import styled from "@emotion/styled";
import { visuallyHidden } from "@mui/utils";

// Hidden on screen, read by screen readers: MUI's visuallyHidden.
export const StyledVisuallyHidden = styled("span")({ ...visuallyHidden });
