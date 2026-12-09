import type { Components, Theme } from "@mui/material";
import { PALETTE } from "../../../styles/common/constants/palette";
import { SHADOWS } from "../../../styles/common/constants/shadows";
import type { PaperVariant } from "./types";

export const ELEVATION_1: PaperVariant = {
  props: { elevation: 1 },
  style: {
    boxShadow: SHADOWS["01"],
  },
};

export const ELEVATION_2: PaperVariant = {
  props: { elevation: 2 },
  style: {
    boxShadow: SHADOWS["02"],
  },
};

export const VARIANT_FOOTER: PaperVariant = {
  props: { variant: "footer" },
  style: {
    backgroundColor: PALETTE.SMOKE_LIGHT,
    boxShadow: `inset 0 1px 0 0 ${PALETTE.SMOKE_MAIN}, inset 0 -1px 0 0 ${PALETTE.SMOKE_MAIN}`,
  },
};

export const VARIANT_MENU: PaperVariant = {
  props: { variant: "menu" },
  style: {
    borderColor: PALETTE.SMOKE_DARK,
    borderRadius: 8,
    borderStyle: "solid",
    borderWidth: 1,
    boxShadow: SHADOWS["02"],
  },
};

export const VARIANT_PANEL: PaperVariant = {
  props: { variant: "panel" },
  style: {
    borderColor: PALETTE.SMOKE_MAIN,
    borderStyle: "solid",
    borderWidth: 1,
    boxShadow: SHADOWS["01"],
  },
};

/**
 * `MuiPaper`'s variants, in cascade order: a later entry wins over an earlier one.
 * MUI's theme merge replaces arrays, so an app overrides one variant by spreading
 * this list and appending its own entry with the same `props`.
 */
export const PAPER_VARIANTS: PaperVariant[] = [
  ELEVATION_1,
  ELEVATION_2,
  VARIANT_FOOTER,
  VARIANT_MENU,
  VARIANT_PANEL,
];

export const MuiPaper: Components<Theme>["MuiPaper"] = {
  styleOverrides: {
    root: {
      variants: PAPER_VARIANTS,
    },
  },
};
