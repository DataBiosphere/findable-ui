import type { CSSObject, Theme, ToggleButtonProps } from "@mui/material";

/**
 * One entry of `MuiToggleButton`'s variants: the props it matches and the styles it applies.
 */
export interface ToggleButtonVariant {
  props: Partial<ToggleButtonProps>;
  style: CSSObject | ((args: { theme: Theme }) => CSSObject);
}
