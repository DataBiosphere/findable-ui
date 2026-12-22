import { jest } from "@jest/globals";
import { ThemeProvider } from "@mui/material";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { render, screen, waitFor } from "@testing-library/react";
import fetchMock from "jest-fetch-mock";
import { type JSX } from "react";
import type { EntityUIConfig, SiteConfig } from "../src/config/entities";
import { TEST_IDS } from "../src/tests/testIds";
import { createAppTheme } from "../src/theme/theme";
import { mockGlobalFetch } from "./utils/fetchMock";
import { buildSummaryExploreState } from "./utils/summaryExploreState";

/**
 * The test's summary response type.
 */
interface TestSummaryResponse {
  donorCount: number;
  totalFileSize: number;
}

type TestSiteConfig = Pick<SiteConfig, "dataSource" | "kyOptions">;

const SITE_CONFIG: TestSiteConfig = {
  dataSource: { url: "https://service.azul.data/" },
  kyOptions: { retry: 0 },
};

let ui: EntityUIConfig | undefined;

jest.unstable_mockModule("../src/config/config", () => ({
  // `getConfig` is mocked with only the relevant parts of the site config included in the return value
  getConfig: jest.fn((): TestSiteConfig => SITE_CONFIG),
}));
// The entities have no request filters (`apiRequestParams`), so the summary sends the user's filters.
jest.unstable_mockModule(
  "../src/views/ExploreView/hooks/UseEntities/hook",
  () => ({
    useEntities: jest.fn((route: string) => ({ route })),
  }),
);
jest.unstable_mockModule("../src/hooks/useCatalog", () => ({
  useCatalog: jest.fn(() => "dcp1"),
}));
jest.unstable_mockModule("../src/hooks/authentication/token/useToken", () => ({
  useToken: jest.fn(() => ({ token: undefined })),
}));
jest.unstable_mockModule("../src/hooks/useConfig", () => ({
  useConfig: jest.fn(() => ({
    entityConfig: { ui },
  })),
}));
jest.unstable_mockModule("../src/hooks/useExploreState", () => ({
  useExploreState: jest.fn(() => ({
    exploreDispatch: jest.fn(),
    exploreState: buildSummaryExploreState({ projects: "biology" }, {}),
  })),
}));

const { SummarySlot } =
  await import("../src/components/Index/components/EntityView/components/slots/SummarySlot/summarySlot");
const { Summary } =
  await import("../src/views/ExploreView/ui/slots/Summary/summary");

/**
 * Marker component placed in the summary slot.
 * @returns The marker.
 */
function Marker(): JSX.Element {
  return <div>marker</div>;
}

/**
 * Maps a summary response to its [count, label] pairs.
 * @param response - Summary response.
 * @returns The pairs.
 */
function mapResponse(response: TestSummaryResponse): [string, string][] {
  return [
    [String(response.donorCount), "Donors"],
    [String(response.totalFileSize), ""],
  ];
}

/**
 * Renders the summary slot with an app's query client provider.
 */
function renderSlot(): void {
  render(
    <ThemeProvider theme={createAppTheme()}>
      <QueryClientProvider client={new QueryClient()}>
        <SummarySlot />
      </QueryClientProvider>
    </ThemeProvider>,
  );
}

beforeAll(mockGlobalFetch);

beforeEach(() => {
  fetchMock.resetMocks();
});

describe("SummarySlot", () => {
  it("renders the element configured for the summary slot", () => {
    ui = { slots: { summarySlot: <Marker /> } };

    renderSlot();

    expect(screen.getByText("marker")).toBeTruthy();
  });

  it("renders nothing without a summary slot", () => {
    ui = { slots: { entityListSlot: [{ component: Marker }] } };

    renderSlot();

    expect(screen.queryByText("marker")).toBeNull();
  });
});

describe("Summary", () => {
  it("renders each mapped count and label, with a dot between them, once the summary arrives", async () => {
    fetchMock.mockResponseOnce(
      JSON.stringify({ donorCount: 12, totalFileSize: 34 }),
    );
    ui = {
      slots: {
        summarySlot: (
          <Summary
            apiPath="index/summary"
            entityListType="projects"
            mapResponse={mapResponse}
          />
        ),
      },
    };

    renderSlot();

    const summary = await waitFor(() =>
      screen.getByTestId(TEST_IDS.ENTITY_SUMMARY),
    );
    expect(summary.textContent).toBe("12Donors34");
    // One dot between the two pairs.
    expect(summary.children).toHaveLength(4);
  });
});
