import type { CSSObject, CircularProgressProps, Theme } from "@mui/material";

/**
 * One entry of `MuiCircularProgress`'s variants: the props it matches and the styles it applies.
 */
export interface CircularProgressVariant {
  props: Partial<CircularProgressProps>;
  style: CSSObject | ((args: { theme: Theme }) => CSSObject);
}
