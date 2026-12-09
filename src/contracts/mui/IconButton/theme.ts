import type { Components, Theme } from "@mui/material";
import { COLOR_MIXES } from "../../../styles/common/constants/colorMixes";
import { PALETTE } from "../../../styles/common/constants/palette";
import type { IconButtonVariant } from "./types";

export const COLOR_INK: IconButtonVariant = {
  props: {
    color: "ink",
  },
  style: {
    color: PALETTE.INK_MAIN,
    // eslint-disable-next-line sort-keys -- disabling key order for readability
    "&:hover": {
      backgroundColor: PALETTE.SMOKE_LIGHT,
    },
  },
};

export const COLOR_INK_LIGHT: IconButtonVariant = {
  props: {
    color: "inkLight",
  },
  style: {
    color: PALETTE.INK_LIGHT,
    // eslint-disable-next-line sort-keys -- disabling key order for readability
    "&:hover": {
      backgroundColor: PALETTE.SMOKE_LIGHT,
    },
  },
};

export const EDGE_END_SIZE_SMALL: IconButtonVariant = {
  props: {
    edge: "end",
    size: "small",
  },
  style: {
    marginRight: -6,
  },
};

export const SIZE_XLARGE: IconButtonVariant = {
  props: {
    size: "xlarge",
  },
  style: {
    padding: 14,
  },
};

export const SIZE_XSMALL: IconButtonVariant = {
  props: {
    size: "xsmall",
  },
  style: {
    padding: 4,
  },
};

export const EDGE_END_SIZE_XSMALL: IconButtonVariant = {
  props: {
    edge: "end",
    size: "xsmall",
  },
  style: {
    marginRight: -4,
  },
};

export const SIZE_XXSMALL: IconButtonVariant = {
  props: {
    size: "xxsmall",
  },
  style: {
    padding: 0,
  },
};

/**
 * `MuiIconButton`'s variants, in cascade order: a later entry wins over an earlier one.
 * MUI's theme merge replaces arrays, so an app overrides one variant by spreading
 * this list and appending its own entry with the same `props`.
 */
export const ICON_BUTTON_VARIANTS: IconButtonVariant[] = [
  COLOR_INK,
  COLOR_INK_LIGHT,
  EDGE_END_SIZE_SMALL,
  SIZE_XLARGE,
  SIZE_XSMALL,
  EDGE_END_SIZE_XSMALL,
  SIZE_XXSMALL,
];

export const MuiIconButton: Components<Theme>["MuiIconButton"] = {
  defaultProps: {
    disableRipple: true,
  },
  styleOverrides: {
    colorPrimary: {
      backgroundColor: PALETTE.PRIMARY_MAIN,
      boxShadow: `0 1px 0 0 ${PALETTE.PRIMARY_DARK}`,
      color: PALETTE.COMMON_WHITE,
      // eslint-disable-next-line sort-keys -- disabling key order for readability
      "&.Mui-disabled": {
        backgroundColor: PALETTE.PRIMARY_MAIN,
        color: PALETTE.COMMON_WHITE,
        opacity: 0.5,
      },
      "&:hover": {
        backgroundColor: PALETTE.PRIMARY_DARK,
      },
      // eslint-disable-next-line sort-keys -- disabling key order for readability
      "&:active": {
        backgroundColor: PALETTE.PRIMARY_DARK,
        boxShadow: "none",
      },
    },
    colorSecondary: {
      backgroundColor: PALETTE.COMMON_WHITE,
      boxShadow: `inset 0 0 0 1px ${PALETTE.SMOKE_DARK}, 0 1px 0 0 ${COLOR_MIXES.COMMON_BLACK_05}`,
      color: PALETTE.INK_MAIN,
      // eslint-disable-next-line sort-keys -- disabling key order for readability
      "&.Mui-disabled": {
        boxShadow: `inset 0 0 0 1px ${PALETTE.SMOKE_DARK}`,
        color: PALETTE.INK_LIGHT,
        opacity: 0.5,
      },
      "&:hover": {
        backgroundColor: PALETTE.SMOKE_LIGHTEST,
      },
      // eslint-disable-next-line sort-keys -- disabling key order for readability
      "&:active": {
        backgroundColor: PALETTE.SMOKE_LIGHTEST,
        boxShadow: `inset 0 0 0 1px ${PALETTE.SMOKE_DARK}`,
      },
    },
    root: {
      borderRadius: 4,
      variants: ICON_BUTTON_VARIANTS,
    },
    sizeLarge: {
      padding: 10,
    },
    sizeMedium: {
      padding: 8,
    },
    sizeSmall: {
      padding: 6,
    },
  },
};
