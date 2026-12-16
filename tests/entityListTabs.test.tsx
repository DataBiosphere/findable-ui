import { jest } from "@jest/globals";
import { ThemeProvider } from "@mui/material";
import { render, screen } from "@testing-library/react";
import type { EntityConfig } from "../src/config/entities";
import { createAppTheme } from "../src/theme/theme";

const ALL_STUDIES = {
  excludeFromTabs: true,
  label: "All Studies",
  route: "all-studies",
} as EntityConfig;
const DATASETS = {
  label: "Datasets",
  route: "datasets",
  ui: { enableTabs: true },
} as EntityConfig;
const DONORS = {
  label: "Donors",
  route: "donors",
  ui: { enableTabs: true },
} as EntityConfig;

const useConfig = jest.fn<() => unknown>();

jest.unstable_mockModule("next/router", () => ({
  default: { push: jest.fn() },
}));
jest.unstable_mockModule("../src/hooks/useConfig", () => ({ useConfig }));
jest.unstable_mockModule("../src/hooks/useExploreState", () => ({
  useExploreState: jest.fn(() => ({ exploreState: { tabValue: "datasets" } })),
}));

const { Tabs } =
  await import("../src/components/Index/components/EntityView/components/navigation/Tabs/tabs");

/**
 * Renders the entity list tabs on the given entity's page.
 * @param entityConfig - Config of the entity whose page renders the tabs.
 */
function renderTabs(entityConfig: EntityConfig): void {
  useConfig.mockReturnValue({
    config: { entities: [DATASETS, ALL_STUDIES, DONORS] },
    entityConfig,
  });
  render(
    <ThemeProvider theme={createAppTheme()}>
      <Tabs />
    </ThemeProvider>,
  );
}

describe("Entity list Tabs", () => {
  it("leaves an entity that sets excludeFromTabs out of the tabs", () => {
    renderTabs(DATASETS);

    expect(screen.getAllByRole("tab").map((tab) => tab.textContent)).toEqual([
      "Datasets",
      "Donors",
    ]);
  });

  it("renders no tabs on the page of an entity without enableTabs", () => {
    renderTabs(ALL_STUDIES);

    expect(screen.queryByRole("tablist")).toBeNull();
  });
});
