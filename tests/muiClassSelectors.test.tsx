import { Button, Stepper, Tab, Tabs, ThemeProvider } from "@mui/material";
import "@testing-library/jest-dom";
import { render } from "@testing-library/react";
import { Stack } from "../src/components/common/Stack/stack";
import { Left } from "../src/components/Layout/components/Header/header.styles";
import { StyledTabs } from "../src/components/Layout/components/Outline/outline.styles";
import { Section } from "../src/components/Table/components/TableToolbar/components/RowPreview/components/Section/components/RowDetail/rowDetail.styles";
import { createAppTheme } from "../src/theme/theme";
import { getEmotionStyles, recordInsertedRules } from "./utils/emotionStyles";

const THEME = createAppTheme();

recordInsertedRules();

/**
 * Returns the first element matching a selector, failing the test when there is none.
 * @param container - Element to search in.
 * @param selector - CSS selector.
 * @returns The matching element.
 */
function getElement(container: Element, selector: string): Element {
  const element = container.querySelector(selector);
  if (!element) throw new Error(`No element matches "${selector}"`);
  return element;
}

// Each test checks both sides of a selector that names an MUI class: the rule is written with that class, and MUI 9
// puts that class on the element the rule targets. A selector left on a class MUI no longer renders fails the second check.
describe("MUI class selectors", () => {
  it("should remove the margin from a tab's icon with the `MuiTab-icon` class", () => {
    const { container } = render(
      <ThemeProvider theme={THEME}>
        <Tabs value={0}>
          <Tab icon={<svg />} iconPosition="end" label="Tab" />
        </Tabs>
      </ThemeProvider>,
    );
    const tab = getElement(container, ".MuiTab-root");

    expect(getEmotionStyles(tab)["&>.MuiTab-icon"]["margin-right"]).toBe("0");
    expect(tab.querySelector(":scope > .MuiTab-icon")).not.toBeNull();
  });

  it("should give the hover underline to horizontal tabs only, using the `MuiTabs-vertical` class", () => {
    const { container } = render(
      <ThemeProvider theme={THEME}>
        <Tabs data-testid="horizontal" value={0}>
          <Tab label="Tab" />
        </Tabs>
        <Tabs data-testid="vertical" orientation="vertical" value={0}>
          <Tab label="Tab" />
        </Tabs>
      </ThemeProvider>,
    );
    const horizontalList = getElement(
      container,
      "[data-testid='horizontal'] .MuiTabs-list",
    );
    const verticalList = getElement(
      container,
      "[data-testid='vertical'] .MuiTabs-list",
    );

    expect(
      getEmotionStyles(horizontalList)[
        "&:not(.MuiTabs-vertical) .MuiTab-root:hover:after"
      ].height,
    ).toBe("3px");
    expect(horizontalList).not.toHaveClass("MuiTabs-vertical");
    expect(verticalList).toHaveClass("MuiTabs-vertical");
  });

  it("should remove the gap between the outline's tabs on the `MuiTabs-list` element", () => {
    const { container } = render(
      <ThemeProvider theme={THEME}>
        <StyledTabs value={0}>
          <Tab label="Tab" />
        </StyledTabs>
      </ThemeProvider>,
    );
    const tabs = getElement(container, ".MuiTabs-root");

    expect(getEmotionStyles(tabs)["& .MuiTabs-list"].gap).toBe("0");
    expect(tabs.querySelector(".MuiTabs-list")).not.toBeNull();
  });

  it("should span a row detail's primary text button across the grid", () => {
    const { container } = render(
      <ThemeProvider theme={THEME}>
        <Section data-testid="section">
          <Button color="primary" variant="text">
            Button
          </Button>
        </Section>
      </ThemeProvider>,
    );
    const section = getElement(container, "[data-testid='section']");

    expect(
      getEmotionStyles(section)["& >.MuiButton-text.MuiButton-colorPrimary"][
        "grid-column"
      ],
    ).toBe("1/-1");
    expect(
      section.querySelector(":scope > .MuiButton-text.MuiButton-colorPrimary"),
    ).not.toBeNull();
  });

  it("should indent the header's first primary nav button by 24px", () => {
    const { container } = render(
      <ThemeProvider theme={THEME}>
        <Left data-testid="left">
          <Button color="primary" variant="nav">
            Button
          </Button>
        </Left>
      </ThemeProvider>,
    );
    const left = getElement(container, "[data-testid='left']");

    expect(
      getEmotionStyles(left)[
        "& .MuiButton-nav.MuiButton-colorPrimary:first-child:not(style)"
      ]["margin-left"],
    ).toBe("24px");
    expect(
      left.querySelector(".MuiButton-nav.MuiButton-colorPrimary:first-child"),
    ).not.toBeNull();
  });
});

describe("Stack", () => {
  it("should apply its alignItems and justifyContent props as styles", () => {
    const { container } = render(
      <ThemeProvider theme={THEME}>
        <Stack alignItems="center" justifyContent="space-between">
          <div />
        </Stack>
      </ThemeProvider>,
    );
    const stack = getElement(container, ".MuiStack-root");

    expect(getEmotionStyles(stack)["&"]).toMatchObject({
      "align-items": "center",
      "justify-content": "space-between",
    });
  });
});

describe("Stepper", () => {
  it("should render a div, not MUI 9's default ol, under the findable-ui theme", () => {
    const { container } = render(
      <ThemeProvider theme={THEME}>
        <Stepper />
      </ThemeProvider>,
    );

    expect(getElement(container, ".MuiStepper-root").tagName).toBe("DIV");
  });
});
