import { matchers } from "@emotion/jest";
import { jest } from "@jest/globals";
import { ThemeProvider } from "@mui/material";
import { render, screen } from "@testing-library/react";
import type { AiConfig } from "../src/common/ai/config/types";
import { createAppTheme } from "../src/theme/theme";

expect.extend(matchers);

const AI_CONFIG: AiConfig = {
  enabled: true,
  routes: { research: "/research/studies", search: "/studies" },
  url: "",
};

jest.unstable_mockModule("../src/hooks/useConfig", () => ({
  useConfig: jest.fn(() => ({ config: { ai: AI_CONFIG } })),
}));
jest.unstable_mockModule(
  "../src/views/ResearchView/state/hooks/UseChatState/hook",
  () => ({
    useChatState: jest.fn(() => ({ state: { status: { loading: false } } })),
  }),
);
jest.unstable_mockModule(
  "../src/views/ResearchView/assistant/components/Form/form",
  () => ({ Form: (): null => null }),
);
jest.unstable_mockModule(
  "../src/views/ResearchView/assistant/components/Input/utils",
  () => ({ getPlaceholder: jest.fn(() => "") }),
);

const { Assistant } =
  await import("../src/views/ResearchView/assistant/assistant");

describe("Assistant", () => {
  it("wraps the Search/Research toggle in its box, which hides itself when the toggle renders nothing", () => {
    render(
      <ThemeProvider theme={createAppTheme()}>
        <Assistant />
      </ThemeProvider>,
    );

    const group = screen
      .getByRole("link", { name: "Search" })
      .closest(".MuiToggleButtonGroup-root");
    expect(group?.parentElement).toHaveStyleRule("display", "none", {
      target: ":empty",
    });
  });
});
