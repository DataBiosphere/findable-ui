import type { Components, Theme } from "@mui/material";
import { PALETTE } from "../../../styles/common/constants/palette";
import type { SvgIconVariant } from "./types";

export const COLOR_INK_LIGHT: SvgIconVariant = {
  props: {
    color: "inkLight",
  },
  style: {
    color: PALETTE.INK_LIGHT,
  },
};

export const COLOR_INK_MAIN: SvgIconVariant = {
  props: {
    color: "inkMain",
  },
  style: {
    color: PALETTE.INK_MAIN,
  },
};

export const FONT_SIZE_MEDIUM: SvgIconVariant = {
  props: {
    fontSize: "medium",
  },
  style: {
    fontSize: "24px",
  },
};

export const FONT_SIZE_XSMALL: SvgIconVariant = {
  props: {
    fontSize: "xsmall",
  },
  style: {
    fontSize: "18px",
  },
};

export const FONT_SIZE_XXLARGE: SvgIconVariant = {
  props: {
    fontSize: "xxlarge",
  },
  style: {
    fontSize: "40px",
  },
};

export const FONT_SIZE_XXSMALL: SvgIconVariant = {
  props: {
    fontSize: "xxsmall",
  },
  style: {
    fontSize: "16px",
  },
};

/**
 * `MuiSvgIcon`'s variants, in cascade order: a later entry wins over an earlier one.
 * MUI's theme merge replaces arrays, so an app overrides one variant by spreading
 * this list and appending its own entry with the same `props`.
 */
export const SVG_ICON_VARIANTS: SvgIconVariant[] = [
  COLOR_INK_LIGHT,
  COLOR_INK_MAIN,
  FONT_SIZE_MEDIUM,
  FONT_SIZE_XSMALL,
  FONT_SIZE_XXLARGE,
  FONT_SIZE_XXSMALL,
];

export const MuiSvgIcon: Components<Theme>["MuiSvgIcon"] = {
  styleOverrides: {
    fontSizeLarge: {
      fontSize: "32px",
    },
    fontSizeSmall: {
      fontSize: "20px",
    },
    root: {
      "&.MuiSelect-icon": {
        color: PALETTE.INK_MAIN,
        right: 8,
      },
      variants: SVG_ICON_VARIANTS,
    },
  },
};
