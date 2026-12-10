import type { CSSObject, Theme, TypographyProps } from "@mui/material";

/**
 * One entry of `MuiTypography`'s variants: the props it matches and the styles it applies.
 */
export interface TypographyVariant {
  props: Partial<TypographyProps>;
  style: CSSObject | ((args: { theme: Theme }) => CSSObject);
}
