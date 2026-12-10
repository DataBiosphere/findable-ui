import type { ButtonGroupProps, CSSObject, Theme } from "@mui/material";

/**
 * One entry of `MuiButtonGroup`'s variants: the props it matches and the styles it applies.
 */
export interface ButtonGroupVariant {
  props: Partial<ButtonGroupProps>;
  style: CSSObject | ((args: { theme: Theme }) => CSSObject);
}
