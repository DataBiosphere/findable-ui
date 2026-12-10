import type { Components, Theme } from "@mui/material";
import { FONT } from "../../../styles/common/constants/font";
import { bpUpSm } from "../../../styles/common/mixins/breakpoints";
import type { InputBaseVariant } from "./types";

/* PRIMARY */
/* TODO: remove `adornedStart` when all input components are refactored to color: secondary */
export const COLOR_PRIMARY: InputBaseVariant = {
  props: { color: "primary" },
  style: {
    adornedStart: {
      gap: 8,
    },
  },
};

/**
 * `MuiInputBase`'s variants, in cascade order: a later entry wins over an earlier one.
 * MUI's theme merge replaces arrays, so an app overrides one variant by spreading
 * this list and appending its own entry with the same `props`.
 */
export const INPUT_BASE_VARIANTS: InputBaseVariant[] = [COLOR_PRIMARY];

export const MuiInputBase: Components<Theme>["MuiInputBase"] = {
  styleOverrides: {
    multiline: {
      height: "unset",
    },
    root: ({ theme }) => ({
      font: FONT.BODY_400,
      fontSize: 16, // overrides default 14px to prevent IOS zoom on focus.
      height: 40,
      letterSpacing: "normal",
      [bpUpSm({ theme })]: {
        fontSize: "14px",
      },
      variants: INPUT_BASE_VARIANTS,
    }),
  },
};
