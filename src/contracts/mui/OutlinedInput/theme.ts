import type { Components, Theme } from "@mui/material";
import { COLOR_MIXES } from "../../../styles/common/constants/colorMixes";
import { PALETTE } from "../../../styles/common/constants/palette";
import { OUTLINED_INPUT_PROPS } from "../../../styles/common/mui/outlinedInput";
import type { OutlinedInputVariant } from "./types";

/* PRIMARY */
export const COLOR_PRIMARY: OutlinedInputVariant = {
  props: { color: OUTLINED_INPUT_PROPS.COLOR.PRIMARY },
  style: {
    "& .MuiSvgIcon-root": {
      color: PALETTE.INK_LIGHT, // Adornment e.g. "SearchIcon". TODO: remove when all input components are refactored to color: secondary.
    },
    "&.Mui-focused": {
      "& .MuiSvgIcon-root": {
        color: PALETTE.INK_MAIN, // Adornment e.g. "SearchIcon". TODO: remove when all input components are refactored to color: secondary.
      },
    },
    // eslint-disable-next-line sort-keys -- disabling key order for specificity
    "&.Mui-disabled": {
      "& .MuiSvgIcon-root": {
        color: PALETTE.INK_LIGHT, // TODO: remove when all input components are refactored to color: secondary.
      },
    },
  },
};

/* SECONDARY */
export const COLOR_SECONDARY: OutlinedInputVariant = {
  props: { color: OUTLINED_INPUT_PROPS.COLOR.SECONDARY },
  style: {
    backgroundColor: PALETTE.COMMON_WHITE,
    boxShadow: `inset 0 2px 0 0 ${COLOR_MIXES.COMMON_BLACK_04}`,
    color: PALETTE.INK_LIGHT,
    padding: "0 12px",
    // eslint-disable-next-line sort-keys -- disabling key order for specificity
    ".MuiOutlinedInput-input": {
      color: "inherit",
      height: 20,
      padding: "10px 0",
      // eslint-disable-next-line sort-keys -- disabling key order for specificity
      "&::placeholder": {
        color: "inherit",
        opacity: 0.8,
      },
    },
    ".MuiOutlinedInput-notchedOutline": {
      borderColor: PALETTE.SMOKE_DARK,
      borderWidth: 1,
    },
    // eslint-disable-next-line sort-keys -- disabling key order for specificity
    "&.Mui-focused": {
      color: PALETTE.INK_MAIN,
      // eslint-disable-next-line sort-keys -- disabling key order for specificity
      ".MuiOutlinedInput-input": {
        "&::placeholder": {
          opacity: 0,
        },
      },
      ".MuiOutlinedInput-notchedOutline": {
        borderColor: PALETTE.INK_MAIN,
        borderWidth: 1,
      },
    },
    // eslint-disable-next-line sort-keys -- disabling key order for specificity
    "&.Mui-disabled": {
      backgroundColor: PALETTE.SMOKE_LIGHT,
      color: PALETTE.INK_LIGHT,
      // eslint-disable-next-line sort-keys -- disabling key order for specificity
      ".MuiOutlinedInput-input": {
        WebkitTextFillColor: "unset",
        // eslint-disable-next-line sort-keys -- disabling key order for specificity
        "&::placeholder": {
          color: "inherit",
          opacity: 1,
        },
      },
      ".MuiOutlinedInput-notchedOutline": {
        borderColor: PALETTE.SMOKE_DARK,
        borderWidth: 1,
      },
    },
  },
};

/**
 * `MuiOutlinedInput`'s variants, in cascade order: a later entry wins over an earlier one.
 * MUI's theme merge replaces arrays, so an app overrides one variant by spreading
 * this list and appending its own entry with the same `props`.
 */
export const OUTLINED_INPUT_VARIANTS: OutlinedInputVariant[] = [
  COLOR_PRIMARY,
  COLOR_SECONDARY,
];

export const MuiOutlinedInput: Components<Theme>["MuiOutlinedInput"] = {
  styleOverrides: {
    input: {
      color: PALETTE.INK_LIGHT,
      height: 20,
      padding: "10px 14px 10px 0",
      // eslint-disable-next-line sort-keys -- disabling key order for readability
      "&:focus": {
        color: PALETTE.INK_MAIN,
      },
    },
    notchedOutline: {
      borderColor: PALETTE.SMOKE_DARK,
    },
    root: {
      backgroundColor: PALETTE.COMMON_WHITE,
      boxShadow: `inset 0 2px 0 0 ${COLOR_MIXES.COMMON_BLACK_04}`,
      paddingLeft: 12, // TODO: remove when all input components are refactored to color: secondary.
      // eslint-disable-next-line sort-keys -- disabling key order for readability
      "&:hover": {
        "& .MuiOutlinedInput-notchedOutline": {
          borderColor: PALETTE.SMOKE_DARK,
        },
      },
      // eslint-disable-next-line sort-keys -- disabling key order for specificity
      "&.Mui-focused": {
        "& .MuiOutlinedInput-notchedOutline": {
          borderColor: PALETTE.INK_MAIN,
          borderWidth: 1,
        },
      },
      // eslint-disable-next-line sort-keys -- disabling key order for specificity
      "&.Mui-disabled": {
        "& .MuiOutlinedInput-notchedOutline": {
          borderColor: PALETTE.SMOKE_DARK,
          borderWidth: 1,
        },
      },
      "&.Mui-error": {
        backgroundColor: PALETTE.ALERT_LIGHTEST,
        // eslint-disable-next-line sort-keys -- disabling key order for specificity
        "& .MuiOutlinedInput-notchedOutline": {
          borderColor: PALETTE.ALERT_MAIN,
          borderWidth: 1,
        },
      },
      variants: OUTLINED_INPUT_VARIANTS,
    },
  },
};
