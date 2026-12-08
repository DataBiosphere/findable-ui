import styled from "@emotion/styled";
import { jest } from "@jest/globals";
import { Chip, type Theme, ThemeProvider } from "@mui/material";
import { composeStories } from "@storybook/react";
import "@testing-library/jest-dom";
import { fireEvent, render, screen } from "@testing-library/react";
import { createRef } from "react";
import { CriterionChip } from "../src/contracts/cc/CriterionChip/criterionChip";
import * as stories from "../src/contracts/cc/CriterionChip/stories/criterionChip.stories";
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

const LABEL = "Recommended";

const OVERRIDE_COLOR = "rgb(1, 2, 3)";

// An app restyling one chip through `className`.
const OverriddenCriterionChip = styled(CriterionChip)`
  background-color: ${OVERRIDE_COLOR};
  color: ${OVERRIDE_COLOR};
`;

const THEME = createAppTheme();

recordInsertedRules();

/**
 * Does nothing; stands in for a chip's click and delete handlers.
 */
function noop(): void {
  // Nothing to do.
}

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
 * Renders a CriterionChip, with any extra props, under the given theme.
 * @param theme - Theme to render with.
 * @param extraProps - Props an untyped caller could still pass, such as color, size or variant.
 * @returns Resolved styles for the root and label elements.
 */
function renderCriterionChipStyles(
  theme: Theme,
  extraProps: object = {},
): Record<string, ResolvedStyles> {
  return renderChipStyles(
    <ThemeProvider theme={theme}>
      <CriterionChip
        {...extraProps}
        label={LABEL}
        onClick={noop}
        onDelete={noop}
      />
    </ThemeProvider>,
  );
}

describe("CriterionChip styles", () => {
  // Pins what CriterionChip adds to a plain removable MUI Chip under MUI's default theme, so restructuring it can't
  // change how criteria look without the snapshot showing it.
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

  // Whatever findable-ui's theme sets on a chip, CriterionChip's own styles set too, so no theme change can move it.
  it("should draw the same under findable-ui's theme as under MUI's default theme", () => {
    expect(getDrawnStyles(renderCriterionChipStyles(THEME))).toEqual(
      getDrawnStyles(renderCriterionChipStyles(MUI_THEME)),
    );
  });

  it("should draw its own focus ring", () => {
    // Under MUI's default theme, which draws no focus ring on a chip.
    const { root } = renderCriterionChipStyles(MUI_THEME);
    expect(
      pickStyles(root, "&:focus-visible", ["outline", "outline-offset"]),
    ).toEqual({
      outline: "2px solid var(--palette-primary-main)",
      "outline-offset": "2px",
    });
  });

  it("should keep its background on keyboard focus", () => {
    // Under MUI's default theme, whose focusVisible background for a removable chip is palette.action.selected.
    const { root } = renderCriterionChipStyles(MUI_THEME);
    expect(root["&.Mui-focusVisible"]["background-color"]).toBe(
      "var(--palette-smoke-main)",
    );
  });

  it("should show a pointer on the chip", () => {
    expect(renderCriterionChipStyles(THEME).root["&"].cursor).toBe("pointer");
  });

  it("should keep the close icon's pointer when the theme's MuiChip sets another cursor", () => {
    const theme = createAppTheme({
      components: {
        MuiChip: { styleOverrides: { deleteIcon: { cursor: "default" } } },
      },
    });
    expect(
      renderCriterionChipStyles(theme).root["& .MuiChip-deleteIcon"].cursor,
    ).toBe("pointer");
  });

  it("should stay unclickable", () => {
    const { container } = render(
      <ThemeProvider theme={THEME}>
        <CriterionChip label={LABEL} onClick={noop} onDelete={noop} />
      </ThemeProvider>,
    );
    const root = container.querySelector(".MuiChip-root") as Element;
    expect(root.classList.contains("MuiChip-clickable")).toBe(false);
    const selectors = Object.keys(getEmotionStyles(root));
    expect(selectors).not.toContain("&:hover");
    expect(selectors).not.toContain("&:active");
  });

  it("should name the chip as removing its filter", () => {
    render(
      <ThemeProvider theme={THEME}>
        <CriterionChip label={LABEL} onClick={noop} onDelete={noop} />
      </ThemeProvider>,
    );
    expect(
      screen.getByRole("button", { name: `Remove filter: ${LABEL}` }),
    ).toBeInTheDocument();
  });

  it("should keep the name's removal text out of view", () => {
    render(
      <ThemeProvider theme={THEME}>
        <CriterionChip label={LABEL} onClick={noop} onDelete={noop} />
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

  it("should remove the criterion when Enter or Space is pressed on it", () => {
    const onClick = jest.fn();
    const onDelete = jest.fn();
    render(
      <ThemeProvider theme={THEME}>
        <CriterionChip label={LABEL} onClick={onClick} onDelete={onDelete} />
      </ThemeProvider>,
    );
    const chip = screen.getByRole("button");
    fireEvent.keyDown(chip, { key: "Enter" });
    fireEvent.keyUp(chip, { key: " " });
    expect(onClick).toHaveBeenCalledTimes(2);
    expect(onDelete).not.toHaveBeenCalled();
  });

  it("should draw a CloseRounded delete icon", () => {
    const { container } = render(
      <ThemeProvider theme={THEME}>
        <CriterionChip label={LABEL} onClick={noop} onDelete={noop} />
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
        <OverriddenCriterionChip label={LABEL} onClick={noop} onDelete={noop} />
      </ThemeProvider>,
    );
    expect(root["&"]["background-color"]).toBe(OVERRIDE_COLOR);
    expect(root["&"].color).toBe(OVERRIDE_COLOR);
  });

  it("should pass its ref to the chip's root", () => {
    const ref = createRef<HTMLDivElement>();
    const { container } = render(
      <ThemeProvider theme={THEME}>
        <CriterionChip label={LABEL} onClick={noop} onDelete={noop} ref={ref} />
      </ThemeProvider>,
    );
    expect(ref.current).toBe(container.querySelector(".MuiChip-root"));
  });
});

describe("CriterionChip color, size and variant", () => {
  // Every size and variant MUI has, so a change to either shows whichever one CriterionChip would otherwise get.
  for (const size of [CHIP_PROPS.SIZE.SMALL, CHIP_PROPS.SIZE.MEDIUM]) {
    for (const variant of [
      CHIP_PROPS.VARIANT.FILLED,
      CHIP_PROPS.VARIANT.OUTLINED,
    ]) {
      it(`should keep its styles when ${size} ${variant} is passed in`, () => {
        // The props type leaves size and variant out; an untyped caller could still pass them.
        expect(renderCriterionChipStyles(THEME, { size, variant })).toEqual(
          renderCriterionChipStyles(THEME),
        );
      });

      it(`should keep its styles when the theme's MuiChip defaults are ${size} ${variant}`, () => {
        const theme = createAppTheme({
          components: { MuiChip: { defaultProps: { size, variant } } },
        });
        expect(renderCriterionChipStyles(theme)).toEqual(
          renderCriterionChipStyles(THEME),
        );
      });
    }
  }

  it("should keep its styles when a color is passed in", () => {
    // The props type leaves color out; an untyped caller could still pass it.
    expect(
      renderCriterionChipStyles(THEME, { color: CHIP_PROPS.COLOR.PRIMARY }),
    ).toEqual(renderCriterionChipStyles(THEME));
  });

  it("should keep its styles when the theme's MuiChip default color changes", () => {
    const theme = createAppTheme({
      components: {
        MuiChip: { defaultProps: { color: CHIP_PROPS.COLOR.PRIMARY } },
      },
    });
    expect(renderCriterionChipStyles(theme)).toEqual(
      renderCriterionChipStyles(THEME),
    );
  });
});
