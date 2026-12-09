import type { CSSObject, SvgIconProps, Theme } from "@mui/material";

/**
 * One entry of `MuiSvgIcon`'s variants: the props it matches and the styles it applies.
 */
export interface SvgIconVariant {
  props: Partial<SvgIconProps>;
  style: CSSObject | ((args: { theme: Theme }) => CSSObject);
}
