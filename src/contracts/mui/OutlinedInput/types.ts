import type { CSSObject, OutlinedInputProps, Theme } from "@mui/material";

/**
 * One entry of `MuiOutlinedInput`'s variants: the props it matches and the styles it applies.
 */
export interface OutlinedInputVariant {
  props: Partial<OutlinedInputProps>;
  style: CSSObject | ((args: { theme: Theme }) => CSSObject);
}
