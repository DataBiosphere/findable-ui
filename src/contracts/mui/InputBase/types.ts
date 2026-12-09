import type { CSSObject, InputBaseProps, Theme } from "@mui/material";

/**
 * One entry of `MuiInputBase`'s variants: the props it matches and the styles it applies.
 */
export interface InputBaseVariant {
  props: Partial<InputBaseProps>;
  style: CSSObject | ((args: { theme: Theme }) => CSSObject);
}
