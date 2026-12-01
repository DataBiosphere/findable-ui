import type { ChipProps, CSSObject, Theme } from "@mui/material";
import type { ChipOwnerState } from "@mui/material/Chip";

/**
 * One entry of `MuiChip`'s `styleOverrides.root.variants` matched by a callback on MUI's owner state, for a match prop
 * values can't express, such as having `onDelete`: the callback and the styles it applies.
 */
export interface ChipStateVariant extends Omit<ChipVariant, "props"> {
  props: (props: { ownerState: ChipOwnerState }) => boolean;
}

/**
 * One entry of `MuiChip`'s `styleOverrides.root.variants`: the props it matches and the styles it applies.
 */
export interface ChipVariant {
  props: Partial<ChipProps>;
  style: CSSObject | ((args: { theme: Theme }) => CSSObject);
}
