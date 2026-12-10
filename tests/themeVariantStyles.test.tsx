import {
  Alert,
  Button,
  ButtonGroup,
  Checkbox,
  CircularProgress,
  IconButton,
  InputBase,
  OutlinedInput,
  Paper,
  SvgIcon,
  type Theme,
  ThemeProvider,
  ToggleButton,
  Typography,
} from "@mui/material";
import { render } from "@testing-library/react";
import { type ComponentType, createElement, type ReactNode } from "react";
import {
  PAPER_VARIANTS,
  VARIANT_PANEL,
} from "../src/contracts/mui/Paper/theme";
import {
  COLOR as ALERT_COLOR,
  SEVERITY as ALERT_SEVERITY,
  VARIANT as ALERT_VARIANT,
} from "../src/styles/common/mui/alert";
import { BUTTON_GROUP_PROPS } from "../src/styles/common/mui/buttonGroup";
import { OUTLINED_INPUT_PROPS } from "../src/styles/common/mui/outlinedInput";
import { TOGGLE_BUTTON_PROPS } from "../src/styles/common/mui/toggleButton";
import { TYPOGRAPHY_PROPS } from "../src/styles/common/mui/typography";
import { createAppTheme } from "../src/theme/theme";
import {
  diffStyles,
  getEmotionStyles,
  MUI_THEME,
  pickStyles,
  recordInsertedRules,
  type ResolvedStyles,
} from "./utils/emotionStyles";

/**
 * One theme variant to check: the component it belongs to, the props it matches, and how to render a component with
 * those props.
 */
interface VariantCase {
  component: string;
  props: object;
  render: () => ReactNode;
  selector: string;
}

const OVERRIDE_COLOR = "rgb(1, 2, 3)";

const THEME = createAppTheme();

recordInsertedRules();

/**
 * Returns one case per variant of a theme component.
 * @param component - Theme component key, e.g. "MuiPaper".
 * @param selector - Selector of the element that holds the variants' styles.
 * @param Component - MUI component to render.
 * @param variantProps - The props each variant matches, in the theme's order.
 * @param extra - Props or children every render needs, such as a toggle button's `value`.
 * @param extra.children - Children to render inside the component.
 * @param extra.props - Props added to every render, left out of the test title.
 * @returns The cases, one per variant.
 */
function casesFor<P extends object>(
  component: string,
  selector: string,
  Component: ComponentType<P>,
  variantProps: Partial<P>[],
  extra: { children?: ReactNode; props?: Partial<P> } = {},
): VariantCase[] {
  return variantProps.map((props) => ({
    component,
    props,
    render: (): ReactNode =>
      createElement(
        Component,
        { ...extra.props, ...props } as P,
        extra.children,
      ),
    selector,
  }));
}

/**
 * Formats a variant's props for a test title, e.g. `edge=end size=small`.
 * @param props - The props a variant matches.
 * @returns The props as space-separated `key=value` pairs.
 */
function formatProps(props: object): string {
  return Object.entries(props)
    .map(([key, value]) => `${key}=${String(value)}`)
    .join(" ");
}

/**
 * Renders a case under the given theme and returns the resolved styles of the element that holds its variants.
 * @param variantCase - Case to render.
 * @param theme - Theme to render with.
 * @returns Resolved styles of the case's element.
 */
function renderCaseStyles(
  variantCase: VariantCase,
  theme: Theme,
): ResolvedStyles {
  return renderStyles(variantCase.render(), variantCase.selector, theme);
}

/**
 * Renders a node under the given theme and returns the resolved styles of one element in it.
 * @param node - Node to render.
 * @param selector - Selector of the element to read.
 * @param theme - Theme to render with.
 * @returns Resolved styles of the element.
 */
function renderStyles(
  node: ReactNode,
  selector: string,
  theme: Theme,
): ResolvedStyles {
  const { container } = render(
    <ThemeProvider theme={theme}>{node}</ThemeProvider>,
  );
  return getEmotionStyles(container.querySelector(selector) as Element);
}

const CASES: VariantCase[] = [
  ...casesFor("MuiAlert", ".MuiAlert-root", Alert, [
    { severity: ALERT_SEVERITY.ERROR },
    { severity: ALERT_SEVERITY.INFO },
    { severity: ALERT_SEVERITY.SUCCESS },
    { severity: ALERT_SEVERITY.WARNING },
    { color: ALERT_COLOR.INK },
    { color: ALERT_COLOR.PRIMARY },
    { color: ALERT_COLOR.SMOKE },
    { variant: ALERT_VARIANT.FILLED },
  ]),
  ...casesFor(
    "MuiButtonGroup",
    ".MuiButtonGroup-root",
    ButtonGroup,
    [
      {
        color: BUTTON_GROUP_PROPS.COLOR.PRIMARY,
        variant: BUTTON_GROUP_PROPS.VARIANT.CONTAINED,
      },
      {
        color: BUTTON_GROUP_PROPS.COLOR.SECONDARY,
        variant: BUTTON_GROUP_PROPS.VARIANT.OUTLINED,
      },
      { size: BUTTON_GROUP_PROPS.SIZE.SMALL },
    ],
    {
      children: [
        <Button key="one">One</Button>,
        <Button key="two">Two</Button>,
      ],
    },
  ),
  ...casesFor("MuiCheckbox", ".MuiCheckbox-root", Checkbox, [
    { size: "xsmall" },
  ]),
  ...casesFor(
    "MuiCircularProgress",
    ".MuiCircularProgress-root",
    CircularProgress,
    [{ color: "alert" }],
  ),
  ...casesFor(
    "MuiIconButton",
    ".MuiIconButton-root",
    IconButton,
    [
      { color: "ink" },
      { color: "inkLight" },
      { edge: "end", size: "small" },
      { size: "xlarge" },
      { size: "xsmall" },
      { edge: "end", size: "xsmall" },
      { size: "xxsmall" },
    ],
    { children: "i" },
  ),
  ...casesFor("MuiInputBase", ".MuiInputBase-root", InputBase, [
    { color: "primary" },
  ]),
  ...casesFor("MuiOutlinedInput", ".MuiOutlinedInput-root", OutlinedInput, [
    { color: OUTLINED_INPUT_PROPS.COLOR.PRIMARY },
    { color: OUTLINED_INPUT_PROPS.COLOR.SECONDARY },
  ]),
  ...casesFor("MuiPaper", ".MuiPaper-root", Paper, [
    { elevation: 1 },
    { elevation: 2 },
    { variant: "footer" },
    { variant: "menu" },
    { variant: "panel" },
  ]),
  ...casesFor(
    "MuiSvgIcon",
    ".MuiSvgIcon-root",
    SvgIcon,
    [
      { color: "inkLight" },
      { color: "inkMain" },
      { fontSize: "medium" },
      { fontSize: "xsmall" },
      { fontSize: "xxlarge" },
      { fontSize: "xxsmall" },
    ],
    { children: <path d="M0 0h24v24H0z" /> },
  ),
  ...casesFor(
    "MuiToggleButton",
    ".MuiToggleButton-root",
    ToggleButton,
    [{ size: TOGGLE_BUTTON_PROPS.SIZE.MEDIUM }],
    { children: "Toggle", props: { value: "toggle" } },
  ),
  ...casesFor(
    "MuiTypography",
    ".MuiTypography-root",
    Typography,
    [
      { variant: TYPOGRAPHY_PROPS.VARIANT.UPPERCASE_500 },
      { color: TYPOGRAPHY_PROPS.COLOR.INK_LIGHT },
      { color: TYPOGRAPHY_PROPS.COLOR.INK_MAIN },
    ],
    { children: "Text" },
  ),
];

describe("theme variant styles", () => {
  // Pins what findable-ui's theme changes for each variant of these components, so moving a variant (for example from
  // a component's `variants` to its `styleOverrides.root.variants`) can't change how it looks without the snapshot
  // showing it. Each case is diffed against MUI's default theme, so MUI's own updates don't show.
  for (const variantCase of CASES) {
    it(`should keep the ${variantCase.component} ${formatProps(variantCase.props)} styles`, () => {
      expect(
        diffStyles(
          renderCaseStyles(variantCase, THEME),
          renderCaseStyles(variantCase, MUI_THEME),
        ),
      ).toMatchSnapshot();
    });
  }
});

describe("replacing one theme variant", () => {
  // An app replaces one variant by spreading the exported list and appending its own entry with the same props,
  // because MUI's theme merge replaces the whole variants array.
  const overrideTheme = createAppTheme({
    components: {
      MuiPaper: {
        styleOverrides: {
          root: {
            variants: [
              ...PAPER_VARIANTS,
              {
                props: VARIANT_PANEL.props,
                style: { borderColor: OVERRIDE_COLOR },
              },
            ],
          },
        },
      },
    },
  });

  it("should apply the app's replacement variant", () => {
    const styles = renderStyles(
      <Paper variant="panel" />,
      ".MuiPaper-root",
      overrideTheme,
    );
    expect(pickStyles(styles, "&", ["border-color"])).toEqual({
      "border-color": OVERRIDE_COLOR,
    });
  });

  it("should keep the variants the app didn't replace", () => {
    const styles = renderStyles(
      <Paper variant="menu" />,
      ".MuiPaper-root",
      overrideTheme,
    );
    expect(
      pickStyles(styles, "&", [
        "border-color",
        "border-radius",
        "border-style",
        "border-width",
        "box-shadow",
      ]),
    ).toEqual({
      "border-color": "var(--palette-smoke-dark)",
      "border-radius": "8px",
      "border-style": "solid",
      "border-width": "1px",
      "box-shadow": "var(--shadows-2)",
    });
  });
});
