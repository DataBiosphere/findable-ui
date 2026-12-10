import { Components, Theme, ThemeOptions } from "@mui/material";
import { DropDownIcon } from "../../components/common/Form/components/Select/components/DropDownIcon/dropDownIcon";
import { MuiAlert } from "../../contracts/mui/Alert/theme";
import { MuiButton } from "../../contracts/mui/Button/theme";
import { MuiButtonGroup } from "../../contracts/mui/ButtonGroup/theme";
import { MuiCheckbox } from "../../contracts/mui/Checkbox/theme";
import { MuiChip } from "../../contracts/mui/Chip/theme";
import { MuiCircularProgress } from "../../contracts/mui/CircularProgress/theme";
import { MuiIconButton } from "../../contracts/mui/IconButton/theme";
import { MuiInputBase } from "../../contracts/mui/InputBase/theme";
import { MuiOutlinedInput } from "../../contracts/mui/OutlinedInput/theme";
import { MuiPaper } from "../../contracts/mui/Paper/theme";
import { MuiSvgIcon } from "../../contracts/mui/SvgIcon/theme";
import { MuiTableCell } from "../../contracts/mui/TableCell/theme";
import { MuiTableSortLabel } from "../../contracts/mui/TableSortLabel/theme";
import { MuiToggleButton } from "../../contracts/mui/ToggleButton/theme";
import { MuiTypography } from "../../contracts/mui/Typography/theme";
import { APP } from "../../styles/common/constants/app";
import { COLOR_MIXES } from "../../styles/common/constants/colorMixes";
import { FONT } from "../../styles/common/constants/font";
import { PALETTE } from "../../styles/common/constants/palette";
import { SHADOWS } from "../../styles/common/constants/shadows";
import { bpUpLg, bpUpSm, bpUpXs } from "../../styles/common/mixins/breakpoints";
import { MuiAlertTitle } from "../components/muiAlertTitle";

// Constants
const FLEX_START = "flex-start";

const MuiAccordion: Components["MuiAccordion"] = {
  defaultProps: {
    disableGutters: true,
    elevation: 0,
    square: true,
  },
  styleOverrides: {
    root: {
      backgroundColor: "transparent",
      boxShadow: `inset 0 1px 0 0 ${PALETTE.SMOKE_MAIN}, inset 0 -1px 0 0 ${PALETTE.SMOKE_MAIN}`,
      // eslint-disable-next-line sort-keys -- disabling key order for readability
      "&:before": {
        display: "none",
      },
      "&:nth-of-type(n+2)": {
        boxShadow: `inset 0 -1px 0 0 ${PALETTE.SMOKE_MAIN}`,
      },
    },
  },
};

const MuiAccordionDetails: Components["MuiAccordionDetails"] = {
  styleOverrides: {
    root: {
      marginBottom: 16,
      padding: "0 32px",
    },
  },
};

const MuiAccordionSummary: Components["MuiAccordionSummary"] = {
  styleOverrides: {
    content: {
      margin: "16px 0",
    },
    root: {
      flexDirection: "row-reverse",
      gap: 8,
      padding: 0,
    },
  },
};

const MuiAppBar: Components["MuiAppBar"] = {
  defaultProps: {
    color: "default",
    elevation: 0,
    position: "static",
  },
  styleOverrides: {
    colorDefault: {
      backgroundColor: PALETTE.COMMON_WHITE,
    },
  },
};

const MuiBackdrop: Components["MuiBackdrop"] = {
  styleOverrides: {
    invisible: {
      backgroundColor: "transparent",
    },
    root: {
      backgroundColor: COLOR_MIXES.INK_MAIN_80,
    },
  },
};

const MuiBreadcrumbs: Components["MuiBreadcrumbs"] = {
  styleOverrides: {
    li: {
      font: FONT.BODY_SMALL_400,
      margin: 0,
      // eslint-disable-next-line sort-keys -- disabling key order for readability
      "& .MuiLink-root": {
        color: "inherit",
      },
      "& .MuiTypography-root": {
        color: "inherit",
        font: "inherit",
      },
    },
    ol: {
      gap: 2,
    },
    root: {
      color: PALETTE.INK_LIGHT,
    },
    separator: {
      margin: 0,
    },
  },
};

const MuiButtonBase: Components["MuiButtonBase"] = {
  defaultProps: {
    disableRipple: true,
    disableTouchRipple: true,
  },
  styleOverrides: {
    root: {
      flex: "none",
      fontFamily: APP.FONT_FAMILY,
    },
  },
};

const MuiCard: Components["MuiCard"] = {
  styleOverrides: {
    root: {
      borderRadius: 8,
    },
  },
};

const MuiCssBaseline: Components["MuiCssBaseline"] = {
  styleOverrides: {
    a: {
      color: PALETTE.PRIMARY_MAIN,
      textDecoration: "none",
      // eslint-disable-next-line sort-keys -- disabling key order for readability
      "&:hover": {
        textDecoration: "underline",
      },
    },
    body: {
      fontFamily: APP.FONT_FAMILY,
    },
    code: {
      font: FONT.BODY_400_2_LINES,
      fontFamily: "Roboto Mono, monospace",
      fontSize: 12,
    },
    html: {
      overscrollBehaviorX: "contain",
    },
    img: {
      display: "block",
    },
    p: {
      margin: "0 0 8px",
      // eslint-disable-next-line sort-keys -- disabling key order for readability
      "&:last-child": {
        margin: 0,
      },
    },
    pre: {
      margin: 0,
      whiteSpace: "pre-wrap",
      wordBreak: "break-word",
    },
    strong: {
      fontWeight: 500,
    },
  },
};

const MuiDialog: Components["MuiDialog"] = {
  styleOverrides: {
    paper: {
      boxShadow: SHADOWS["02"],
    },
    root: {
      "& .MuiBackdrop-root": {
        backgroundColor: COLOR_MIXES.INK_MAIN_60,
      },
    },
  },
};

const MuiDialogActions: Components["MuiDialogActions"] = {
  styleOverrides: {
    root: {
      padding: 20,
    },
  },
};

const MuiDialogContent: Components["MuiDialogContent"] = {
  styleOverrides: {
    root: {
      borderColor: PALETTE.SMOKE_MAIN,
      padding: 20,
    },
  },
};

const MuiDialogTitle: Components<Theme>["MuiDialogTitle"] = {
  styleOverrides: {
    root: ({ theme }) => ({
      ...theme.typography.heading,
      alignItems: "center",
      display: "grid",
      gridAutoFlow: "column",
      padding: 20,
      [bpUpSm({ theme })]: {},
      // eslint-disable-next-line sort-keys -- disabling key order for readability
      "& .MuiIconButton-edgeEnd": {
        alignSelf: FLEX_START,
        justifySelf: "flex-end",
      },
    }),
  },
};

const MuiDivider: Components["MuiDivider"] = {
  styleOverrides: {
    root: {
      borderColor: PALETTE.SMOKE_MAIN,
    },
  },
};

const MuiDrawer: Components["MuiDrawer"] = {
  styleOverrides: {
    paper: {
      overflowY: "visible", // required; allows backdrop button to render outside of drawer container
    },
  },
};

const MuiFormControlLabel: Components["MuiFormControlLabel"] = {
  styleOverrides: {
    label: {
      font: FONT.BODY_400,
    },
    root: {
      gap: 8,
      margin: 0,
    },
  },
};

const MuiFormGroup: Components["MuiFormGroup"] = {
  styleOverrides: {
    root: {
      alignItems: FLEX_START,
      gap: 12,
    },
  },
};

const MuiFormHelperText: Components["MuiFormHelperText"] = {
  styleOverrides: {
    root: {
      font: FONT.BODY_SMALL_400,
      // eslint-disable-next-line sort-keys -- disabling key order for readability
      "&.Mui-error": {
        color: PALETTE.ALERT_MAIN,
      },
    },
  },
};

const MuiLink: Components["MuiLink"] = {
  defaultProps: {
    underline: "always",
  },
  styleOverrides: {
    root: {
      cursor: "pointer",
      textDecorationColor: "currentColor",
      textDecorationSkipInk: "none",
      textUnderlinePosition: "from-font",
    },
    underlineNone: {
      "&:hover": {
        textDecoration: "none",
      },
    },
  },
};

const MuiListItemButton: Components["MuiListItemButton"] = {
  styleOverrides: {
    root: {
      font: FONT.BODY_400,
      minHeight: "unset",
      padding: "10px 16px",
      // eslint-disable-next-line sort-keys -- disabling key order for readability
      "&:hover, &.Mui-focusVisible": {
        backgroundColor: PALETTE.SMOKE_LIGHT,
      },
      // eslint-disable-next-line sort-keys -- disabling key order for readability
      "&.Mui-selected": {
        backgroundColor: "unset",
        // eslint-disable-next-line sort-keys -- disabling key order for readability
        "&:hover, &.Mui-focusVisible": {
          backgroundColor: PALETTE.SMOKE_LIGHT,
        },
      },
    },
  },
};

const MuiListItemText: Components["MuiListItemText"] = {
  styleOverrides: {
    root: {
      margin: 0,
    },
  },
};

const MuiListSubheader: Components["MuiListSubheader"] = {
  defaultProps: { disableSticky: true },
  styleOverrides: {
    root: {
      color: PALETTE.INK_MAIN,
      font: FONT.BODY_500,
    },
  },
};

const MuiMenuItem: Components["MuiMenuItem"] = {
  defaultProps: { disableRipple: true },
  styleOverrides: {
    root: {
      font: FONT.BODY_400,
      minHeight: "unset",
      padding: "10px 16px",
    },
  },
};

const MuiRadio: Components["MuiRadio"] = {
  defaultProps: {
    disableRipple: true,
  },
  styleOverrides: {
    root: {
      color: PALETTE.SMOKE_DARK,
      padding: 0,
      // eslint-disable-next-line sort-keys -- disabling key order for readability
      "&.Mui-disabled": {
        color: PALETTE.SMOKE_DARK,
        opacity: "50%",
      },
      "&.MuiRadio-colorDefault": {
        color: PALETTE.INK_LIGHT,
        // eslint-disable-next-line sort-keys -- disabling key order for readability
        "&.Mui-disabled": {
          color: PALETTE.SMOKE_MAIN,
          opacity: "100%",
        },
      },
      "&:hover": {
        backgroundColor: "transparent",
      },
    },
  },
};

const MuiSelect: Components["MuiSelect"] = {
  defaultProps: {
    IconComponent: DropDownIcon,
  },
  styleOverrides: {
    select: {
      minHeight: "unset",
      paddingRight: "36px !important", // Overrides MuiSelect css selector specificity.
    },
  },
};

const MuiTab: Components["MuiTab"] = {
  styleOverrides: {
    labelIcon: {
      gap: 8,
      // eslint-disable-next-line sort-keys -- disabling key order for readability
      "& > img": {
        maxHeight: 20, // Tab image max height.
      },
    },
    root: {
      color: PALETTE.INK_LIGHT,
      font: FONT.BODY_500,
      marginBottom: 3,
      minHeight: "unset",
      minWidth: "unset",
      opacity: 1,
      padding: 12,
      textTransform: "capitalize",
      // eslint-disable-next-line sort-keys -- disabling key order for readability
      "&.Mui-selected": {
        color: PALETTE.INK_MAIN,
      },
      // eslint-disable-next-line sort-keys -- disabling key order for readability
      "& > .MuiTab-icon": {
        marginRight: 0,
      },
    },
  },
};

/**
 * MUI 9's Stepper renders an `<ol>`, but findable-ui's `Step` renders a `<div>` (`FluidPaper`), and an `<ol>` may only
 * contain `<li>`. The Stepper renders a `<div>`, as it did before MUI 9, so a stepper of findable-ui steps stays valid.
 */
const MuiStepper: Components<Theme>["MuiStepper"] = {
  defaultProps: {
    component: "div",
  },
};

const MuiTabs: Components<Theme>["MuiTabs"] = {
  defaultProps: {
    textColor: "inherit",
    variant: "scrollable",
  },
  styleOverrides: {
    indicator: {
      borderTopLeftRadius: 12,
      borderTopRightRadius: 12,
      height: 3,
    },
    list: {
      gap: 8,
      // eslint-disable-next-line sort-keys -- disabling key order for readability
      "&:not(.MuiTabs-vertical)": {
        ".MuiTab-root": {
          "&:hover": {
            color: PALETTE.INK_MAIN,
            overflow: "visible",
            // eslint-disable-next-line sort-keys -- disabling key order for readability
            "&:after": {
              backgroundColor: PALETTE.SMOKE_DARK,
              borderRadius: "12px 12px 0 0",
              bottom: -3,
              content: '""',
              height: 3,
              left: 0,
              position: "absolute",
              width: "100%",
            },
          },
          // eslint-disable-next-line sort-keys -- disabling key order for readability
          "&.Mui-selected": {
            "&:hover": {
              overflow: "unset",
              // eslint-disable-next-line sort-keys -- disabling key order for readability
              "&:after": {
                content: "none",
              },
            },
          },
        },
      },
    },
    root: {
      boxShadow: `inset 0 -1px 0 0 ${PALETTE.SMOKE_MAIN}`,
      minHeight: "unset",
      position: "relative", // Positions scroll fuzz.
    },
    scroller: ({ theme }) => ({
      margin: 0,
      padding: "0 8px",
      [bpUpSm({ theme })]: {
        padding: 0,
      },
    }),
  },
};

const MuiToggleButtonGroup: Components["MuiToggleButtonGroup"] = {
  styleOverrides: {
    grouped: {
      border: "none !important", // Overrides "grouped" css selector specificity.
      borderRadius: "4px !important", // Overrides "grouped" css selector specificity.
      margin: "0 !important", // Overrides "grouped" css selector specificity.
    },
    root: {
      backgroundColor: PALETTE.SMOKE_MAIN,
      borderRadius: 6,
      color: PALETTE.INK_MAIN,
      display: "grid",
      gridAutoColumns: "1fr",
      gridAutoFlow: "column",
      padding: 2,
    },
  },
};

const MuiToolbar: Components<Theme>["MuiToolbar"] = {
  styleOverrides: {
    root: ({ theme }) => ({
      [bpUpXs({ theme })]: {
        paddingLeft: 12,
        paddingRight: 12,
      },
      [bpUpLg({ theme })]: {
        paddingLeft: 16,
        paddingRight: 16,
      },
    }),
  },
};

const MuiTooltip: Components["MuiTooltip"] = {
  defaultProps: {
    enterTouchDelay: 0,
    leaveTouchDelay: 4000,
    placement: "top",
  },
  styleOverrides: {
    arrow: {
      color: PALETTE.INK_MAIN,
      // eslint-disable-next-line sort-keys -- disabling key order for readability
      "&:before": {
        borderRadius: 1,
      },
    },
    tooltip: {
      backgroundColor: PALETTE.INK_MAIN,
      boxShadow: SHADOWS["02"],
      boxSizing: "content-box",
      font: FONT.BODY_SMALL_400,
      padding: "8px 12px",
    },
  },
};

export const components: ThemeOptions["components"] = {
  MuiAccordion,
  MuiAccordionDetails,
  MuiAccordionSummary,
  MuiAlert: MuiAlert,
  MuiAlertTitle: MuiAlertTitle,
  MuiAppBar,
  MuiBackdrop,
  MuiBreadcrumbs,
  MuiButton,
  MuiButtonBase,
  MuiButtonGroup: MuiButtonGroup,
  MuiCard,
  MuiCheckbox,
  MuiChip,
  MuiCircularProgress,
  MuiCssBaseline,
  MuiDialog,
  MuiDialogActions,
  MuiDialogContent,
  MuiDialogTitle,
  MuiDivider,
  MuiDrawer,
  MuiFormControlLabel,
  MuiFormGroup,
  MuiFormHelperText,
  MuiIconButton,
  MuiInputBase,
  MuiLink,
  MuiListItemButton,
  MuiListItemText,
  MuiListSubheader,
  MuiMenuItem,
  MuiOutlinedInput,
  MuiPaper,
  MuiRadio,
  MuiSelect,
  MuiStepper,
  MuiSvgIcon,
  MuiTab,
  MuiTableCell: MuiTableCell,
  MuiTableSortLabel,
  MuiTabs,
  MuiToggleButton,
  MuiToggleButtonGroup,
  MuiToolbar,
  MuiTooltip,
  MuiTypography,
};
