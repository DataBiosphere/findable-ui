import styled from "@emotion/styled";
import { Chip, Theme, ThemeProvider } from "@mui/material";
import { composeStories } from "@storybook/react";
import "@testing-library/jest-dom";
import { render } from "@testing-library/react";
import { STATUS_CHIP_PROPS } from "../src/contracts/cc/StatusChip/constants";
import { StatusChip } from "../src/contracts/cc/StatusChip/statusChip";
import * as stories from "../src/contracts/cc/StatusChip/stories/statusChip.stories";
import { CHIP_PROPS } from "../src/contracts/mui/Chip/constants";
import { createAppTheme } from "../src/theme/theme";
import { renderChipStyles } from "./utils/chipStyles";
import {
  diffStyles,
  getEmotionStyles,
  MUI_THEME,
  recordInsertedRules,
  ResolvedStyles,
} from "./utils/emotionStyles";

const { DEFAULT } = composeStories(stories);

const LABEL = "Label";

const OVERRIDE_COLOR = "rgb(1, 2, 3)";

// An app restyling one status chip through `className`.
const OverriddenStatusChip = styled(StatusChip)`
  background-color: ${OVERRIDE_COLOR};
  color: ${OVERRIDE_COLOR};
`;

const THEME = createAppTheme();

recordInsertedRules();

/**
 * Does nothing; stands in for a chip's click handler.
 */
function noop(): void {
  // Nothing to do.
}

describe("StatusChip styles", () => {
  for (const color of Object.values(STATUS_CHIP_PROPS.COLOR)) {
    // Pins what findable-ui adds to a plain MUI Chip under MUI's default theme, so restructuring StatusChip or
    // MuiChip can't change how status chips look without the snapshot showing it.
    it(`should keep the ${color} styles`, () => {
      const chip = renderChipStyles(<DEFAULT color={color} label={LABEL} />);
      const base = renderChipStyles(
        <ThemeProvider theme={MUI_THEME}>
          <Chip color={color} label={LABEL} />
        </ThemeProvider>,
      );
      expect({
        label: diffStyles(chip.label, base.label),
        root: diffStyles(chip.root, base.root),
      }).toMatchSnapshot();
    });
  }

  it("should set its colours itself, not from the theme's MuiChip colour variants", () => {
    // MUI's default theme has none of findable-ui's MuiChip colour variants, so the same declarations there show they
    // come from StatusChip's own styles. The values are palette CSS variables, which the theme's palette still sets.
    for (const color of Object.values(STATUS_CHIP_PROPS.COLOR)) {
      const chip = renderChipStyles(
        <ThemeProvider theme={MUI_THEME}>
          <StatusChip color={color} label={LABEL} />
        </ThemeProvider>,
      );
      const themed = renderChipStyles(
        <ThemeProvider theme={THEME}>
          <StatusChip color={color} label={LABEL} />
        </ThemeProvider>,
      );
      expect(chip.root["&"]["background-color"]).toBe(
        themed.root["&"]["background-color"],
      );
      expect(chip.root["&"].color).toBe(themed.root["&"].color);
    }
  });

  it("should pass its tabIndex to the chip's root", () => {
    const { container } = render(
      <StatusChip
        color={STATUS_CHIP_PROPS.COLOR.DEFAULT}
        label={LABEL}
        tabIndex={0}
      />,
    );
    expect(container.querySelector(".MuiChip-root")).toHaveAttribute(
      "tabindex",
      "0",
    );
  });

  it("should stay unclickable when given an onClick", () => {
    const { container } = render(
      <ThemeProvider theme={THEME}>
        <StatusChip
          color={STATUS_CHIP_PROPS.COLOR.DEFAULT}
          label={LABEL}
          onClick={noop}
        />
      </ThemeProvider>,
    );
    const root = container.querySelector(".MuiChip-root") as Element;
    expect(root.classList.contains("MuiChip-clickable")).toBe(false);
    const selectors = Object.keys(getEmotionStyles(root));
    expect(selectors).not.toContain("&:hover");
    expect(selectors).not.toContain("&:active");
  });

  it("should let a className override the colours", () => {
    const { root } = renderChipStyles(
      <ThemeProvider theme={THEME}>
        <OverriddenStatusChip
          color={STATUS_CHIP_PROPS.COLOR.DEFAULT}
          label={LABEL}
        />
      </ThemeProvider>,
    );
    expect(root["&"]["background-color"]).toBe(OVERRIDE_COLOR);
    expect(root["&"].color).toBe(OVERRIDE_COLOR);
  });
});

describe("StatusChip size and variant", () => {
  /**
   * Renders a default StatusChip, with any extra props, under the given theme.
   * @param theme - Theme to render with.
   * @param extraProps - Props an untyped caller could still pass, such as size or variant.
   * @returns Resolved styles for the root and label elements.
   */
  function renderDefaultStatusChipStyles(
    theme: Theme,
    extraProps: object = {},
  ): Record<string, ResolvedStyles> {
    return renderChipStyles(
      <ThemeProvider theme={theme}>
        <StatusChip
          {...extraProps}
          color={STATUS_CHIP_PROPS.COLOR.DEFAULT}
          label={LABEL}
        />
      </ThemeProvider>,
    );
  }

  // Every size and variant MUI has, so a change to either shows whichever one StatusChip would otherwise get.
  for (const size of [CHIP_PROPS.SIZE.SMALL, CHIP_PROPS.SIZE.MEDIUM]) {
    for (const variant of [
      CHIP_PROPS.VARIANT.FILLED,
      CHIP_PROPS.VARIANT.OUTLINED,
    ]) {
      it(`should keep its styles when ${size} ${variant} is passed in`, () => {
        // The props type leaves size and variant out; an untyped caller could still pass them.
        expect(renderDefaultStatusChipStyles(THEME, { size, variant })).toEqual(
          renderDefaultStatusChipStyles(THEME),
        );
      });

      it(`should keep its styles when the theme's MuiChip defaults are ${size} ${variant}`, () => {
        const theme = createAppTheme({
          components: { MuiChip: { defaultProps: { size, variant } } },
        });
        expect(renderDefaultStatusChipStyles(theme)).toEqual(
          renderDefaultStatusChipStyles(THEME),
        );
      });
    }
  }
});
