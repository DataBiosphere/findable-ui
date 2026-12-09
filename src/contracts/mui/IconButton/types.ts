import type { CSSObject, IconButtonProps, Theme } from "@mui/material";

/**
 * One entry of `MuiIconButton`'s variants: the props it matches and the styles it applies.
 */
export interface IconButtonVariant {
  props: Partial<IconButtonProps>;
  style: CSSObject | ((args: { theme: Theme }) => CSSObject);
}
