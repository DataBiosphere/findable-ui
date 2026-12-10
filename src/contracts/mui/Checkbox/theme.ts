import type { Components, Theme } from "@mui/material";
import { PALETTE } from "../../../styles/common/constants/palette";
import type { CheckboxVariant } from "./types";

export const SIZE_XSMALL: CheckboxVariant = {
  props: {
    size: "xsmall",
  },
  style: {
    fontSize: "18px",
  },
};

/**
 * `MuiCheckbox`'s variants, in cascade order: a later entry wins over an earlier one.
 * MUI's theme merge replaces arrays, so an app overrides one variant by spreading
 * this list and appending its own entry with the same `props`.
 */
export const CHECKBOX_VARIANTS: CheckboxVariant[] = [SIZE_XSMALL];

export const MuiCheckbox: Components<Theme>["MuiCheckbox"] = {
  defaultProps: {
    size: "xsmall",
  },
  styleOverrides: {
    root: {
      color: PALETTE.SMOKE_DARK,
      padding: 0,
      // eslint-disable-next-line sort-keys -- disabling key order for readability
      "&.Mui-disabled": {
        color: PALETTE.SMOKE_DARK,
      },
      variants: CHECKBOX_VARIANTS,
    },
  },
};
