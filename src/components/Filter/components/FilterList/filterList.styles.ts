import { css } from "@emotion/react";
import styled from "@emotion/styled";
import {
  listItemButtonClasses,
  listItemTextClasses,
  List as MList,
} from "@mui/material";
import { SELECTED_VALUE_CLASS_NAME } from "../../../../common/categories/views/select/constants";
import { PALETTE } from "../../../../styles/common/constants/palette";
import { LIST_MARGIN } from "../../common/constants";

export const MuiListItemButtonRoot = css`
  .${listItemButtonClasses.root} {
    gap: 8px;
    padding: 10px 16px;

    &.Mui-disabled {
      color: ${PALETTE.SMOKE_MAIN};
      opacity: 1;
    }

    // A fixed or excluded value can't be toggled: no pointer, no hover background, and the term (checkbox, label and count) drawn lighter.
    &.${SELECTED_VALUE_CLASS_NAME.EXCLUDED},
      &.${SELECTED_VALUE_CLASS_NAME.FIXED} {
      cursor: default;
      opacity: 0.6;

      &:hover:not(.${listItemButtonClasses.focusVisible}) {
        background-color: transparent;
      }
    }
  }
`;

export const MuiListItemTextRoot = css`
  .${listItemTextClasses.root} {
    align-items: center;
    display: grid;
    gap: 8px;
    grid-template-columns: 1fr auto;

    > span {
      min-width: 0; /* required; flexbox child min-width property is "auto" by default making overflow-wrap ineffectual */
    }
  }
`;

export const StyledList = styled(MList)`
  && {
    overflow-wrap: break-word;
    margin: ${LIST_MARGIN}px 0;
    padding: 0;
  }

  // List subheading
  .MuiListSubheader-root {
    padding: 8px 16px;
  }

  // Group divider
  .MuiDivider-root {
    margin: 8px 0;
  }

  // List item
  ${MuiListItemButtonRoot}

  // List item text
  ${MuiListItemTextRoot}
`;
