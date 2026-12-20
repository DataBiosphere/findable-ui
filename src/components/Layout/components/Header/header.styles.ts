import { css } from "@emotion/react";
import styled from "@emotion/styled";
import { AppBar as MAppBar } from "@mui/material";
import { PALETTE } from "../../../../styles/common/constants/palette";
import { pinnedFocus } from "../../../../styles/common/mixins/pinned";
import { HEADER_HEIGHT, HEADER_HEIGHT_VAR } from "./common/constants";

// See https://github.com/emotion-js/emotion/issues/1105.
// See https://github.com/emotion-js/emotion/releases/tag/%40emotion%2Fcache%4011.10.2.
const ignoreSsrWarning =
  "/* emotion-disable-server-rendering-unsafe-selector-warning-please-do-not-use-this-the-warning-exists-for-a-reason */";

/**
 * Clears the sticky header when the page scrolls to a target: hash links,
 * focus and scrollIntoView. Server-rendered, so it applies on first load.
 */
export const scrollPadding = css`
  html {
    scroll-padding-top: ${HEADER_HEIGHT_VAR};
  }
`;

export const AppBar = styled(MAppBar)`
  border-bottom: 1px solid ${PALETTE.SMOKE_MAIN};

  ${pinnedFocus};

  &.MuiPaper-elevation0 {
    border-bottom: 1px solid transparent;
  }

  .MuiToolbar-root {
    display: grid;
    gap: 16px;
    grid-template-areas: "left center right";
    grid-template-columns: 1fr auto 1fr;
    height: ${HEADER_HEIGHT}px;
    min-height: unset;
    /* Containing block for the search bar, which hangs below the toolbar at
       top: 100%. MUI's Toolbar sets this in its own base styles; declaring it
       here means the anchor does not depend on that implementation detail. */
    position: relative;
  }
` as typeof MAppBar;

const group = css`
  align-items: center;
  display: flex;
  flex: 1;
`;

export const Left = styled.div`
  ${group};
  gap: 16px;
  grid-area: left;
  justify-content: flex-start;

  /* The first link keeps its margin when selected, so the links don't move. */
  .MuiButton-nav.MuiButton-colorPrimary,
  .MuiButton-activeNav.MuiButton-colorPrimary {
    &:first-child:not(style)${ignoreSsrWarning} {
      margin-left: 16px;
    }
  }
`;

export const Center = styled.div`
  ${group};
  grid-area: center;
  justify-content: center;
`;

export const Right = styled.div`
  ${group};
  gap: 8px;
  grid-area: right;
  justify-content: flex-end;
`;
