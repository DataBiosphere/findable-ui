import styled from "@emotion/styled";
import { Chip, type Theme, ThemeProvider } from "@mui/material";
import { composeStories } from "@storybook/react";
import "@testing-library/jest-dom";
import { render, screen } from "@testing-library/react";
import { createRef } from "react";
import { FILTER_CHIP_STATUS } from "../src/contracts/cc/FilterChip/constants";
import { FilterChip } from "../src/contracts/cc/FilterChip/filterChip";
import * as stories from "../src/contracts/cc/FilterChip/stories/filterChip.stories";
import { CHIP_PROPS } from "../src/contracts/mui/Chip/constants";
import { createAppTheme } from "../src/theme/theme";
import { renderChipStyles } from "./utils/chipStyles";
import {
  diffStyles,
  getEmotionStyles,
  MUI_THEME,
  pickStyles,
  recordInsertedRules,
  type ResolvedStyles,
} from "./utils/emotionStyles";

const { DEFAULT } = composeStories(stories);

const LABEL = "male";

const OVERRIDE_COLOR = "rgb(1, 2, 3)";

// An app restyling one chip through `className`.
const OverriddenFilterChip = styled(FilterChip)`
  background-color: ${OVERRIDE_COLOR};
  color: ${OVERRIDE_COLOR};
`;

const THEME = createAppTheme();

// A theme that changes a primary removable chip's colours and focused background, so FilterChip's own rules show.
const PRIMARY_OVERRIDE_THEME = createAppTheme({
  components: {
    MuiChip: {
      styleOverrides: {
        colorPrimary: {
          backgroundColor: OVERRIDE_COLOR,
          color: OVERRIDE_COLOR,
        },
        root: { "&.Mui-focusVisible": { backgroundColor: OVERRIDE_COLOR } },
      },
    },
  },
});

recordInsertedRules();

/**
 * Returns the styles a chip is drawn with: its root's, and its label's own styles overlaid by the root's
 * `& .MuiChip-label` rule, which is more specific, so it wins wherever both set a property.
 * @param chip - Resolved styles for the root and label elements.
 * @returns The root's styles, and the label's drawn styles.
 */
function getDrawnStyles(
  chip: Record<string, ResolvedStyles>,
): Record<string, ResolvedStyles> {
  return {
    label: {
      ...chip.label,
      "&": { ...chip.label["&"], ...chip.root["& .MuiChip-label"] },
    },
    root: chip.root,
  };
}

/**
 * Does nothing; stands in for a chip's click and delete handlers.
 */
function noop(): void {
  // Nothing to do.
}

/**
 * Renders a FilterChip, with any extra props, under the given theme.
 * @param theme - Theme to render with.
 * @param extraProps - Props an untyped caller could still pass, such as color, size or variant.
 * @returns Resolved styles for the root and label elements.
 */
function renderFilterChipStyles(
  theme: Theme,
  extraProps: object = {},
): Record<string, ResolvedStyles> {
  return renderChipStyles(
    <ThemeProvider theme={theme}>
      <FilterChip
        label={LABEL}
        {...extraProps}
        onClick={noop}
        onDelete={noop}
      />
    </ThemeProvider>,
  );
}

describe("FilterChip styles", () => {
  // Pins what the DEFAULT story's chip draws beyond a plain removable MUI Chip under MUI's default theme, so
  // restructuring FilterChip can't change how filter tags look without the snapshot showing it. The story renders under
  // findable-ui's theme, through the global decorator, so the label's own 400 font is the theme's; the root's
  // `& .MuiChip-label` rule, FilterChip's 500, overrides it.
  it("should keep its styles", () => {
    const chip = renderChipStyles(<DEFAULT />);
    const base = renderChipStyles(
      <ThemeProvider theme={MUI_THEME}>
        <Chip label={LABEL} onDelete={noop} />
      </ThemeProvider>,
    );
    expect({
      label: diffStyles(chip.label, base.label),
      root: diffStyles(chip.root, base.root),
    }).toMatchSnapshot();
  });

  // Whatever findable-ui's theme sets on a chip, FilterChip's own styles set too, so no theme change can move it.
  it("should draw the same under findable-ui's theme as under MUI's default theme", () => {
    expect(getDrawnStyles(renderFilterChipStyles(THEME))).toEqual(
      getDrawnStyles(renderFilterChipStyles(MUI_THEME)),
    );
  });

  it("should keep its primary colours when the theme's MuiChip changes them", () => {
    const { root } = renderFilterChipStyles(PRIMARY_OVERRIDE_THEME);
    expect(pickStyles(root, "&", ["background-color", "color"])).toEqual({
      "background-color": "var(--palette-primary-main)",
      color: "var(--palette-primary-contrastText)",
    });
  });

  it("should draw its own focus ring", () => {
    // Under MUI's default theme, which draws no focus ring on a chip.
    const { root } = renderFilterChipStyles(MUI_THEME);
    expect(
      pickStyles(root, "&:focus-visible", ["outline", "outline-offset"]),
    ).toEqual({
      outline: "2px solid var(--palette-primary-main)",
      "outline-offset": "2px",
    });
  });

  it("should keep its darker background on keyboard focus when the theme's MuiChip changes it", () => {
    const { root } = renderFilterChipStyles(PRIMARY_OVERRIDE_THEME);
    expect(root["&.Mui-focusVisible"]["background-color"]).toBe(
      "var(--palette-primary-dark)",
    );
  });

  it("should show a pointer on the chip", () => {
    // Under MUI's default theme, which gives an unclickable chip no pointer.
    expect(renderFilterChipStyles(MUI_THEME).root["&"].cursor).toBe("pointer");
  });

  it("should keep the close icon's pointer when the theme's MuiChip sets another cursor", () => {
    const theme = createAppTheme({
      components: {
        MuiChip: { styleOverrides: { deleteIcon: { cursor: "default" } } },
      },
    });
    expect(
      renderFilterChipStyles(theme).root["& .MuiChip-deleteIcon"].cursor,
    ).toBe("pointer");
  });

  it("should keep the close icon's colour on hover and when pressed", () => {
    // Under MUI's default theme, which fades a primary chip's close icon and changes it on hover and when pressed.
    const { root } = renderFilterChipStyles(MUI_THEME);
    expect(root["& .MuiChip-deleteIcon"].color).toBe("inherit");
    expect(root["& .MuiChip-deleteIcon:hover"].color).toBe("inherit");
    expect(root["& .MuiChip-deleteIcon:active"].color).toBe("inherit");
  });

  it("should keep its radius when the theme's MuiChip changes it", () => {
    const theme = createAppTheme({
      components: {
        MuiChip: { styleOverrides: { root: { borderRadius: 4 } } },
      },
    });
    expect(renderFilterChipStyles(theme).root["&"]["border-radius"]).toBe(
      "16px",
    );
  });

  it("should truncate its label when the theme's MuiChip stops the truncation", () => {
    const theme = createAppTheme({
      components: {
        MuiChip: {
          styleOverrides: {
            label: {
              overflow: "visible",
              textOverflow: "clip",
              whiteSpace: "normal",
            },
            root: { maxWidth: "none" },
          },
        },
      },
    });
    const { label, root } = getDrawnStyles(renderFilterChipStyles(theme));
    expect(root["&"]["max-width"]).toBe("100%");
    expect(
      pickStyles(label, "&", ["overflow", "text-overflow", "white-space"]),
    ).toEqual({
      overflow: "hidden",
      "text-overflow": "ellipsis",
      "white-space": "nowrap",
    });
  });

  it("should name the chip as removing its filter", () => {
    render(
      <ThemeProvider theme={THEME}>
        <FilterChip label={LABEL} onClick={noop} onDelete={noop} />
      </ThemeProvider>,
    );
    expect(
      screen.getByRole("button", { name: `Remove filter: ${LABEL}` }),
    ).toBeInTheDocument();
  });

  it("should keep the name's removal text out of view", () => {
    render(
      <ThemeProvider theme={THEME}>
        <FilterChip label={LABEL} onClick={noop} onDelete={noop} />
      </ThemeProvider>,
    );
    expect(
      pickStyles(getEmotionStyles(screen.getByText("Remove filter:")), "&", [
        "clip-path",
        "position",
      ]),
    ).toEqual({
      "clip-path": "inset(50%)",
      position: "absolute",
    });
  });

  it("should stay unclickable", () => {
    const { container } = render(
      <ThemeProvider theme={THEME}>
        <FilterChip label={LABEL} onClick={noop} onDelete={noop} />
      </ThemeProvider>,
    );
    const root = container.querySelector(".MuiChip-root") as Element;
    expect(root.classList.contains("MuiChip-clickable")).toBe(false);
    const selectors = Object.keys(getEmotionStyles(root));
    expect(selectors).not.toContain("&:hover");
    expect(selectors).not.toContain("&:active");
  });

  it("should draw a CloseRounded delete icon", () => {
    const { container } = render(
      <ThemeProvider theme={THEME}>
        <FilterChip label={LABEL} onClick={noop} onDelete={noop} />
      </ThemeProvider>,
    );
    expect(
      container.querySelector(
        ".MuiChip-deleteIcon[data-testid='CloseRoundedIcon']",
      ),
    ).not.toBeNull();
  });

  it("should let a className override the colours", () => {
    const { root } = renderChipStyles(
      <ThemeProvider theme={THEME}>
        <OverriddenFilterChip label={LABEL} onClick={noop} onDelete={noop} />
      </ThemeProvider>,
    );
    expect(root["&"]["background-color"]).toBe(OVERRIDE_COLOR);
    expect(root["&"].color).toBe(OVERRIDE_COLOR);
  });

  it("should pass its ref to the chip's root", () => {
    const ref = createRef<HTMLDivElement>();
    const { container } = render(
      <ThemeProvider theme={THEME}>
        <FilterChip label={LABEL} onClick={noop} onDelete={noop} ref={ref} />
      </ThemeProvider>,
    );
    expect(ref.current).toBe(container.querySelector(".MuiChip-root"));
  });
});

describe("FilterChip color, size and variant", () => {
  // Every size and variant MUI has, so a change to either shows whichever one FilterChip would otherwise get.
  for (const size of [CHIP_PROPS.SIZE.SMALL, CHIP_PROPS.SIZE.MEDIUM]) {
    for (const variant of [
      CHIP_PROPS.VARIANT.FILLED,
      CHIP_PROPS.VARIANT.OUTLINED,
    ]) {
      it(`should keep its styles when ${size} ${variant} is passed in`, () => {
        // The props type leaves size and variant out; an untyped caller could still pass them.
        expect(renderFilterChipStyles(THEME, { size, variant })).toEqual(
          renderFilterChipStyles(THEME),
        );
      });

      it(`should keep its styles when the theme's MuiChip defaults are ${size} ${variant}`, () => {
        const theme = createAppTheme({
          components: { MuiChip: { defaultProps: { size, variant } } },
        });
        expect(renderFilterChipStyles(theme)).toEqual(
          renderFilterChipStyles(THEME),
        );
      });
    }
  }

  it("should keep its styles when a color is passed in", () => {
    // The props type leaves color out; an untyped caller could still pass it.
    expect(
      renderFilterChipStyles(THEME, { color: CHIP_PROPS.COLOR.SUCCESS }),
    ).toEqual(renderFilterChipStyles(THEME));
  });

  it("should keep its styles when the theme's MuiChip default color changes", () => {
    const theme = createAppTheme({
      components: {
        MuiChip: { defaultProps: { color: CHIP_PROPS.COLOR.SUCCESS } },
      },
    });
    expect(renderFilterChipStyles(theme)).toEqual(
      renderFilterChipStyles(THEME),
    );
  });

  it("should draw a not applied chip grey with ink text, also on keyboard focus", () => {
    const { root } = renderFilterChipStyles(PRIMARY_OVERRIDE_THEME, {
      status: FILTER_CHIP_STATUS.NOT_APPLIED,
    });
    const selector = `&[data-status="${FILTER_CHIP_STATUS.NOT_APPLIED}"]`;
    expect(pickStyles(root, selector, ["background-color", "color"])).toEqual({
      "background-color": "var(--palette-smoke-dark)",
      color: "var(--palette-ink-main)",
    });
    expect(root[`${selector}.Mui-focusVisible`]["background-color"]).toBe(
      "var(--palette-smoke-dark)",
    );
  });

  it("should show the default cursor on a fixed chip", () => {
    const { root } = renderChipStyles(
      <ThemeProvider theme={MUI_THEME}>
        <FilterChip label={LABEL} status={FILTER_CHIP_STATUS.FIXED} />
      </ThemeProvider>,
    );
    expect(root[`&[data-status="${FILTER_CHIP_STATUS.FIXED}"]`].cursor).toBe(
      "default",
    );
  });
});
