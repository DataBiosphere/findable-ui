import type { Components, Theme } from "@mui/material";
import { PALETTE } from "../../../styles/common/constants/palette";
import type { CircularProgressVariant } from "./types";

export const COLOR_ALERT: CircularProgressVariant = {
  props: {
    color: "alert",
  },
  style: {
    color: PALETTE.ALERT_MAIN,
  },
};

/**
 * `MuiCircularProgress`'s variants, in cascade order: a later entry wins over an earlier one.
 * MUI's theme merge replaces arrays, so an app overrides one variant by spreading
 * this list and appending its own entry with the same `props`.
 */
export const CIRCULAR_PROGRESS_VARIANTS: CircularProgressVariant[] = [
  COLOR_ALERT,
];

export const MuiCircularProgress: Components<Theme>["MuiCircularProgress"] = {
  styleOverrides: {
    circle: {
      strokeLinecap: "round",
    },
    root: {
      variants: CIRCULAR_PROGRESS_VARIANTS,
    },
  },
};
