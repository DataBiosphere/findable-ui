import type { CSSObject, CheckboxProps, Theme } from "@mui/material";

/**
 * One entry of `MuiCheckbox`'s variants: the props it matches and the styles it applies.
 */
export interface CheckboxVariant {
  props: Partial<CheckboxProps>;
  style: CSSObject | ((args: { theme: Theme }) => CSSObject);
}
