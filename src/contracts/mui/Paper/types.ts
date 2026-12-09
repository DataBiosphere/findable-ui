import type { CSSObject, PaperProps, Theme } from "@mui/material";

/**
 * One entry of `MuiPaper`'s variants: the props it matches and the styles it applies.
 */
export interface PaperVariant {
  props: Partial<PaperProps>;
  style: CSSObject | ((args: { theme: Theme }) => CSSObject);
}
