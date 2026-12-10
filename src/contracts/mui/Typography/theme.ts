import type { Components, Theme } from "@mui/material";
import { PALETTE } from "../../../styles/common/constants/palette";
import { TYPOGRAPHY_PROPS } from "../../../styles/common/mui/typography";
import type { TypographyVariant } from "./types";

export const VARIANT_UPPERCASE_500: TypographyVariant = {
  props: { variant: TYPOGRAPHY_PROPS.VARIANT.UPPERCASE_500 },
  style: { textTransform: "uppercase" },
};

// MUI 9's Typography maps `color` only to palette keys with a `main` and to `text*` keys, so the theme maps
// the ink palette paths.
export const COLOR_INK_LIGHT: TypographyVariant = {
  props: { color: TYPOGRAPHY_PROPS.COLOR.INK_LIGHT },
  style: { color: PALETTE.INK_LIGHT },
};

export const COLOR_INK_MAIN: TypographyVariant = {
  props: { color: TYPOGRAPHY_PROPS.COLOR.INK_MAIN },
  style: { color: PALETTE.INK_MAIN },
};

/**
 * `MuiTypography`'s variants, in cascade order: a later entry wins over an earlier one.
 * MUI's theme merge replaces arrays, so an app overrides one variant by spreading
 * this list and appending its own entry with the same `props`.
 */
export const TYPOGRAPHY_VARIANTS: TypographyVariant[] = [
  VARIANT_UPPERCASE_500,
  COLOR_INK_LIGHT,
  COLOR_INK_MAIN,
];

export const MuiTypography: Components<Theme>["MuiTypography"] = {
  defaultProps: {
    variant: "inherit",
  },
  styleOverrides: {
    gutterBottom: {
      marginBottom: 8,
    },
    root: {
      variants: TYPOGRAPHY_VARIANTS,
    },
  },
};
