import type { Components, Theme } from "@mui/material";
import { InfoIcon } from "../../../components/common/CustomIcon/components/InfoIcon/infoIcon";
import { WarningIcon } from "../../../components/common/CustomIcon/components/WarningIcon/warningIcon";
import { ErrorIcon } from "../../../contracts/cc/icons/ErrorIcon/errorIcon";
import { SuccessIcon } from "../../../contracts/cc/icons/SuccessIcon/successIcon";
import { COLOR_MIXES } from "../../../styles/common/constants/colorMixes";
import { FONT } from "../../../styles/common/constants/font";
import { PALETTE } from "../../../styles/common/constants/palette";
import { SIZE } from "../../../styles/common/constants/size";
import { COLOR, SEVERITY, VARIANT } from "../../../styles/common/mui/alert";
import { FONT_SIZE } from "../../../styles/common/mui/icon";
import type { AlertVariant } from "./types";

export const SEVERITY_ERROR: AlertVariant = {
  props: { severity: SEVERITY.ERROR },
  style: {
    backgroundColor: PALETTE.ALERT_LIGHTEST,
    border: `1px solid ${COLOR_MIXES.ALERT_MAIN_32}`,
    // eslint-disable-next-line sort-keys -- disabling key order for readability
    "& .MuiAlert-icon": {
      color: PALETTE.ALERT_MAIN,
    },
  },
};

export const SEVERITY_INFO: AlertVariant = {
  props: { severity: SEVERITY.INFO },
  style: {
    backgroundColor: PALETTE.INFO_LIGHTEST,
    border: `1px solid ${COLOR_MIXES.INFO_MAIN_32}`,
    // eslint-disable-next-line sort-keys -- disabling key order for readability
    "& .MuiAlert-icon": {
      color: PALETTE.INFO_MAIN,
    },
  },
};

export const SEVERITY_SUCCESS: AlertVariant = {
  props: { severity: SEVERITY.SUCCESS },
  style: {
    backgroundColor: PALETTE.SUCCESS_LIGHTEST,
    border: `1px solid ${COLOR_MIXES.SUCCESS_MAIN_32}`,
    // eslint-disable-next-line sort-keys -- disabling key order for readability
    "& .MuiAlert-icon": {
      color: PALETTE.SUCCESS_MAIN,
    },
  },
};

export const SEVERITY_WARNING: AlertVariant = {
  props: { severity: SEVERITY.WARNING },
  style: {
    backgroundColor: PALETTE.WARNING_LIGHTEST,
    border: `1px solid ${COLOR_MIXES.WARNING_MAIN_32}`,
    // eslint-disable-next-line sort-keys -- disabling key order for readability
    "& .MuiAlert-icon": {
      color: PALETTE.WARNING_MAIN,
    },
  },
};

export const COLOR_INK: AlertVariant = {
  props: { color: COLOR.INK },
  style: {
    backgroundColor: PALETTE.INK_MAIN,
    color: PALETTE.COMMON_WHITE,
    // eslint-disable-next-line sort-keys -- disabling key order for readability
    ".MuiLink-root": {
      color: PALETTE.COMMON_WHITE,
    },
  },
};

export const COLOR_PRIMARY: AlertVariant = {
  props: { color: COLOR.PRIMARY },
  style: {
    backgroundColor: PALETTE.PRIMARY_MAIN,
    color: PALETTE.COMMON_WHITE,
    // eslint-disable-next-line sort-keys -- disabling key order for readability
    ".MuiLink-root": {
      color: PALETTE.COMMON_WHITE,
    },
  },
};

export const COLOR_SMOKE: AlertVariant = {
  props: { color: COLOR.SMOKE },
  style: {
    backgroundColor: PALETTE.SMOKE_LIGHT,
  },
};

export const VARIANT_FILLED: AlertVariant = {
  props: { variant: VARIANT.FILLED },
  style: {
    border: "none",
  },
};

/**
 * `MuiAlert`'s variants, in cascade order: a later entry wins over an earlier one.
 * MUI's theme merge replaces arrays, so an app overrides one variant by spreading
 * this list and appending its own entry with the same `props`.
 */
export const ALERT_VARIANTS: AlertVariant[] = [
  SEVERITY_ERROR,
  SEVERITY_INFO,
  SEVERITY_SUCCESS,
  SEVERITY_WARNING,
  COLOR_INK,
  COLOR_PRIMARY,
  COLOR_SMOKE,
  VARIANT_FILLED,
];

export const MuiAlert: Components<Theme>["MuiAlert"] = {
  defaultProps: {
    elevation: 1,
    iconMapping: {
      error: ErrorIcon({ fontSize: FONT_SIZE.SMALL }),
      info: InfoIcon({ fontSize: FONT_SIZE.SMALL }),
      success: SuccessIcon({ fontSize: FONT_SIZE.SMALL }),
      warning: WarningIcon({ fontSize: FONT_SIZE.SMALL }),
    },
    size: SIZE.MEDIUM,
  },
  styleOverrides: {
    icon: {
      opacity: 1,
      padding: 0,
    },
    message: {
      display: "grid",
      font: FONT.BODY_500,
      gap: 4,
      padding: 0,
    },
    root: {
      alignItems: "flex-start",
      borderRadius: 8,
      color: PALETTE.INK_MAIN,
      padding: 16,
      variants: ALERT_VARIANTS,
    },
  },
};
