import { matchers } from "@emotion/jest";
import { jest } from "@jest/globals";
import { ThemeProvider } from "@mui/material";
import "@testing-library/jest-dom";
import { render, screen } from "@testing-library/react";
import type { ReactNode } from "react";
import type { AiConfig } from "../src/common/ai/config/types";
import type { EntityUIConfig } from "../src/config/entities";
import { createAppTheme } from "../src/theme/theme";

expect.extend(matchers);

const AI_CONFIG: AiConfig = {
  enabled: true,
  routes: { research: "/research/studies", search: "/studies" },
  url: "",
};
const CLASS_NAME = "app-toggle";

let ai: AiConfig | undefined;
let ui: EntityUIConfig | undefined;

jest.unstable_mockModule("../src/hooks/useConfig", () => ({
  useConfig: jest.fn(() => ({
    config: { ai },
    entityConfig: { ui },
  })),
}));

const { EntityViewSlot } =
  await import("../src/components/Index/components/EntityView/components/slots/EntityViewSlot/entityViewSlot");
const { ToggleButtonGroup } =
  await import("../src/views/ExploreView/ui/slots/ToggleButtonGroup/toggleButtonGroup");
const { StyledBox } =
  await import("../src/views/ExploreView/ui/slots/ToggleButtonGroup/toggleButtonGroup.styles");

/**
 * Renders the given node inside the app theme.
 * @param node - Node to render.
 * @returns The render result's container.
 */
function renderWithTheme(node: ReactNode): HTMLElement {
  return render(<ThemeProvider theme={createAppTheme()}>{node}</ThemeProvider>)
    .container;
}

describe("ToggleButtonGroup (explore)", () => {
  beforeEach(() => {
    ai = AI_CONFIG;
    ui = undefined;
  });

  it("links to the configured search and research routes, with search as the current page", () => {
    renderWithTheme(<ToggleButtonGroup />);

    const search = screen.getByRole("link", { name: "Search" });
    const research = screen.getByRole("link", { name: /Research/ });
    expect(search).toHaveAttribute("href", AI_CONFIG.routes.search);
    expect(search).toHaveAttribute("aria-current", "page");
    expect(research).toHaveAttribute("href", AI_CONFIG.routes.research);
    expect(research).not.toHaveAttribute("aria-current");
  });

  it("renders nothing without AI routes configured", () => {
    ai = undefined;

    const container = renderWithTheme(<ToggleButtonGroup />);

    expect(container.innerHTML).toBe("");
  });

  it("renders the toggle button group, with the given class name, and no padded box of its own", () => {
    const container = renderWithTheme(
      <ToggleButtonGroup className={CLASS_NAME} />,
    );

    const group = container.firstElementChild;
    expect(group).toHaveClass("MuiToggleButtonGroup-root", CLASS_NAME);
  });

  it("has a box, for wrapping the toggle, that hides itself when the toggle renders nothing", () => {
    ai = undefined;

    const container = renderWithTheme(
      <StyledBox>
        <ToggleButtonGroup />
      </StyledBox>,
    );

    expect(container.firstElementChild).toHaveStyleRule("display", "none", {
      target: ":empty",
    });
  });

  it("renders once when the app places it in the entity view slot", () => {
    ui = {
      slots: {
        entityViewSlot: [
          { component: ToggleButtonGroup, props: { className: CLASS_NAME } },
        ],
      },
    };

    const container = renderWithTheme(<EntityViewSlot />);

    expect(screen.getAllByRole("link", { name: "Search" })).toHaveLength(1);
    expect(container.querySelectorAll(`.${CLASS_NAME}`)).toHaveLength(1);
  });

  it("renders no toggle in the entity view slot without AI routes configured", () => {
    ai = undefined;
    ui = {
      slots: {
        entityViewSlot: [{ component: ToggleButtonGroup }],
      },
    };

    renderWithTheme(<EntityViewSlot />);

    expect(screen.queryByRole("link")).toBeNull();
  });
});
