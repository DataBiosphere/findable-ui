import type { AlertProps, CSSObject, Theme } from "@mui/material";

/**
 * One entry of `MuiAlert`'s variants: the props it matches and the styles it applies.
 */
export interface AlertVariant {
  props: Partial<AlertProps>;
  style: CSSObject | ((args: { theme: Theme }) => CSSObject);
}
