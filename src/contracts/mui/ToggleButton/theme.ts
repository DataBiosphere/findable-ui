import type { Components, Theme } from "@mui/material";
import { FONT } from "../../../styles/common/constants/font";
import { PALETTE } from "../../../styles/common/constants/palette";
import { TOGGLE_BUTTON_PROPS } from "../../../styles/common/mui/toggleButton";
import type { ToggleButtonVariant } from "./types";

export const SIZE_MEDIUM: ToggleButtonVariant = {
  props: { size: TOGGLE_BUTTON_PROPS.SIZE.MEDIUM },
  style: { padding: "8px 16px" },
};

/**
 * `MuiToggleButton`'s variants, in cascade order: a later entry wins over an earlier one.
 * MUI's theme merge replaces arrays, so an app overrides one variant by spreading
 * this list and appending its own entry with the same `props`.
 */
export const TOGGLE_BUTTON_VARIANTS: ToggleButtonVariant[] = [SIZE_MEDIUM];

export const MuiToggleButton: Components<Theme>["MuiToggleButton"] = {
  styleOverrides: {
    root: {
      backgroundColor: PALETTE.SMOKE_MAIN,
      border: "none",
      borderRadius: 4,
      color: PALETTE.INK_MAIN,
      flex: 1,
      font: FONT.BODY_500,
      // eslint-disable-next-line sort-keys -- disabling key order for readability
      "&:hover": {
        backgroundColor: PALETTE.SMOKE_LIGHTEST,
      },
      // eslint-disable-next-line sort-keys -- disabling key order for readability
      "&.Mui-selected": {
        backgroundColor: PALETTE.COMMON_WHITE,
        // eslint-disable-next-line sort-keys -- disabling key order for readability
        "&:hover": {
          backgroundColor: PALETTE.COMMON_WHITE,
        },
      },
      variants: TOGGLE_BUTTON_VARIANTS,
    },
  },
};
