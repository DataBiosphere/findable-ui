import { jest } from "@jest/globals";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { act, renderHook, waitFor } from "@testing-library/react";
import fetchMock from "jest-fetch-mock";
import { type JSX, type ReactNode } from "react";
import { renderToString } from "react-dom/server.node";
import type { ExploreState } from "../src/providers/exploreState";
import { getRequests, mockGlobalFetch } from "./utils/fetchMock";
import { buildSummaryExploreState } from "./utils/summaryExploreState";

/**
 * The test's summary response type.
 */
interface TestSummaryResponse {
  donorCount: number;
}

const API_PATH = "index/summary";
const SUMMARY: TestSummaryResponse = { donorCount: 1 };

let filterState: ExploreState["filterState"];

jest.unstable_mockModule("../src/hooks/useCatalog", () => ({
  useCatalog: jest.fn(() => "dcp1"),
}));
jest.unstable_mockModule("../src/hooks/authentication/token/useToken", () => ({
  useToken: jest.fn(() => ({ token: undefined })),
}));
jest.unstable_mockModule("../src/hooks/useExploreState", () => ({
  useExploreState: jest.fn(() => ({
    exploreDispatch: jest.fn(),
    exploreState: buildSummaryExploreState(
      { files: "files", projects: "biology" },
      { biology: filterState, files: [] },
    ),
  })),
}));

const { useGetSummaryQueryData } =
  await import("../src/views/ExploreView/ui/slots/Summary/hooks/UseGetSummaryQueryData/hook");

/**
 * Creates a wrapper with an app's query client provider.
 * @param queryClient - The app's query client.
 * @returns Wrapper.
 */
function makeWrapper(
  queryClient: QueryClient,
): ({ children }: { children: ReactNode }) => JSX.Element {
  return function Wrapper({ children }: { children: ReactNode }): JSX.Element {
    return (
      <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
    );
  };
}

/**
 * Returns the summary query key for the given filters, as the summary query builds it.
 * @param filters - Filters.
 * @returns Query key.
 */
function summaryKey(
  filters: ExploreState["filterState"],
): ["summary", string, string, boolean, ExploreState["filterState"]] {
  return ["summary", API_PATH, "dcp1", false, filters];
}

beforeAll(mockGlobalFetch);

beforeEach(() => {
  fetchMock.resetMocks();
  filterState = [];
});

describe("useGetSummaryQueryData", () => {
  it("makes no request when no summary is cached", async () => {
    const queryClient = new QueryClient();

    const { result } = renderHook(
      () => useGetSummaryQueryData<TestSummaryResponse>(API_PATH, "projects"),
      {
        wrapper: makeWrapper(queryClient),
      },
    );
    await act(() => new Promise((resolve) => setTimeout(resolve, 50)));

    expect(result.current).toBeUndefined();
    expect(getRequests()).toHaveLength(0);
  });

  it("returns the cached summary, and re-renders when it changes", async () => {
    const queryClient = new QueryClient();

    const { result } = renderHook(
      () => useGetSummaryQueryData<TestSummaryResponse>(API_PATH, "projects"),
      {
        wrapper: makeWrapper(queryClient),
      },
    );
    expect(result.current).toBeUndefined();

    act(() => {
      queryClient.setQueryData(summaryKey(filterState), SUMMARY);
    });
    await waitFor(() => expect(result.current).toEqual(SUMMARY));

    act(() => {
      queryClient.setQueryData(summaryKey(filterState), { donorCount: 2 });
    });
    await waitFor(() => expect(result.current).toEqual({ donorCount: 2 }));
    expect(getRequests()).toHaveLength(0);
  });

  it("returns nothing on mount when only another filter state's summary is cached", () => {
    const queryClient = new QueryClient();
    queryClient.setQueryData(summaryKey([]), SUMMARY);
    filterState = [{ categoryKey: "organ", value: ["brain"] }];

    const { result } = renderHook(
      () => useGetSummaryQueryData<TestSummaryResponse>(API_PATH, "projects"),
      {
        wrapper: makeWrapper(queryClient),
      },
    );

    expect(result.current).toBeUndefined();
  });

  it("returns the previous summary while the summary for new filters loads", async () => {
    const queryClient = new QueryClient();
    queryClient.setQueryData(summaryKey([]), SUMMARY);

    const { rerender, result } = renderHook(
      () => useGetSummaryQueryData<TestSummaryResponse>(API_PATH, "projects"),
      {
        wrapper: makeWrapper(queryClient),
      },
    );
    expect(result.current).toEqual(SUMMARY);

    const brainFilters = [{ categoryKey: "organ", value: ["brain"] }];
    filterState = brainFilters;
    rerender();
    expect(result.current).toEqual(SUMMARY);

    act(() => {
      queryClient.setQueryData(summaryKey(brainFilters), { donorCount: 2 });
    });
    await waitFor(() => expect(result.current).toEqual({ donorCount: 2 }));
    expect(getRequests()).toHaveLength(0);
  });

  it("returns nothing for another summary path", () => {
    const queryClient = new QueryClient();
    queryClient.setQueryData(summaryKey(filterState), SUMMARY);

    const { result } = renderHook(
      () =>
        useGetSummaryQueryData<TestSummaryResponse>(
          "other/summary",
          "projects",
        ),
      {
        wrapper: makeWrapper(queryClient),
      },
    );

    expect(result.current).toBeUndefined();
  });

  it("renders on the server", () => {
    const queryClient = new QueryClient();
    queryClient.setQueryData(summaryKey(filterState), SUMMARY);

    /**
     * Renders the cached donor count.
     * @returns The donor count.
     */
    function DonorCount(): JSX.Element {
      const summary = useGetSummaryQueryData<TestSummaryResponse>(
        API_PATH,
        "projects",
      );
      return <span>{summary?.donorCount}</span>;
    }

    expect(
      renderToString(
        <QueryClientProvider client={queryClient}>
          <DonorCount />
        </QueryClientProvider>,
      ),
    ).toBe("<span>1</span>");
  });
});
