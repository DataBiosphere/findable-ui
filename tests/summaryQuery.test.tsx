import { jest } from "@jest/globals";
import {
  focusManager,
  onlineManager,
  QueryClient,
  QueryClientProvider,
} from "@tanstack/react-query";
import { act, renderHook, waitFor } from "@testing-library/react";
import fetchMock from "jest-fetch-mock";
import { Component, type JSX, type ReactNode } from "react";
import type { ApiRequestParams, SiteConfig } from "../src/config/entities";
import type { ExploreState } from "../src/providers/exploreState";
import { getRequests, mockGlobalFetch } from "./utils/fetchMock";
import { buildSummaryExploreState } from "./utils/summaryExploreState";

type TestSiteConfig = Pick<SiteConfig, "dataSource" | "kyOptions">;

const SITE_CONFIG: TestSiteConfig = {
  dataSource: { url: "https://service.azul.data/" },
  // jsdom has no `AbortSignal.any`, so ky would retry a cancelled request into a later test; browsers don't.
  kyOptions: { retry: 0 },
};

const API_PATH = "index/summary";
const REGISTERED = { registered_access: 1 };
const SUMMARY_URL = `https://service.azul.data/${API_PATH}`;
const TOKEN = "test-token";

let apiRequestParams: ApiRequestParams | undefined;
let catalog: string | undefined;
let entityListType: string;
let filterState: ExploreState["filterState"];
let filesFilterState: ExploreState["filterState"];
let token: string | undefined;

jest.unstable_mockModule("../src/config/config", () => ({
  // `getConfig` is mocked with only the relevant parts of the site config included in the return value
  getConfig: jest.fn((): TestSiteConfig => SITE_CONFIG),
}));
// The entity's request filters (`apiRequestParams`); none unless a test sets them.
jest.unstable_mockModule(
  "../src/views/ExploreView/hooks/UseEntities/hook",
  () => ({
    useEntities: jest.fn((route: string) => ({ apiRequestParams, route })),
  }),
);
jest.unstable_mockModule("../src/hooks/useCatalog", () => ({
  useCatalog: jest.fn(() => catalog),
}));
jest.unstable_mockModule("../src/hooks/authentication/token/useToken", () => ({
  useToken: jest.fn(() => ({ token })),
}));
// Projects and samples share a filter group; files has its own. The top-level copy holds the projects filters, as
// it does in the render where the page has switched to files but explore state hasn't selected files yet.
jest.unstable_mockModule("../src/hooks/useExploreState", () => ({
  useExploreState: jest.fn(() => ({
    exploreDispatch: jest.fn(),
    exploreState: buildSummaryExploreState(
      { files: "files", projects: "biology", samples: "biology" },
      { biology: filterState, files: filesFilterState },
      filterState,
    ),
  })),
}));

const { useQuery } =
  await import("../src/views/ExploreView/ui/slots/Summary/query/useQuery");
const { useQueryKey } =
  await import("../src/views/ExploreView/ui/slots/Summary/query/useQueryKey");
const { useGetSummaryQueryData } =
  await import("../src/views/ExploreView/ui/slots/Summary/hooks/UseGetSummaryQueryData/hook");
const { DataExplorerError } = await import("../src/types/error");

interface Deferred {
  resolve: (body: string) => void;
}

/**
 * Error boundary recording the error it catches.
 */
class ErrorBoundary extends Component<
  { children: ReactNode; onError: (error: Error) => void },
  { hasError: boolean }
> {
  state = { hasError: false };

  static getDerivedStateFromError(): { hasError: boolean } {
    return { hasError: true };
  }

  componentDidCatch(error: Error): void {
    this.props.onError(error);
  }

  render(): ReactNode {
    return this.state.hasError ? null : this.props.children;
  }
}

/**
 * Returns the URL of a summary request.
 * @param params - Search params, in request order.
 * @returns Request URL.
 */
function summaryUrl(params: Record<string, string>): string {
  return `${SUMMARY_URL}?${new URLSearchParams(params).toString()}`;
}

/**
 * Returns an Azul summary response body.
 * @param donorCount - Donor count.
 * @returns Response body.
 */
function responseBody(donorCount: number): string {
  return JSON.stringify({ donorCount });
}

/**
 * Creates an app query client whose defaults all differ from the summary query's settings.
 * @returns Query client.
 */
function makeAppQueryClient(): QueryClient {
  return new QueryClient({
    defaultOptions: {
      queries: {
        gcTime: 0,
        networkMode: "online",
        refetchInterval: 20,
        refetchOnMount: false,
        refetchOnReconnect: true,
        refetchOnWindowFocus: true,
        retry: 3,
        retryDelay: 0,
        staleTime: 0,
        throwOnError: false,
      },
    },
  });
}

/**
 * Creates a wrapper with an app's query client provider and an error boundary.
 * @param onError - Called with the error caught by the error boundary.
 * @param queryClient - The app's query client; a new one with TanStack's defaults by default.
 * @returns Wrapper.
 */
function makeWrapper(
  onError: (error: Error) => void = jest.fn(),
  queryClient: QueryClient = new QueryClient(),
): ({ children }: { children: ReactNode }) => JSX.Element {
  return function Wrapper({ children }: { children: ReactNode }): JSX.Element {
    return (
      <QueryClientProvider client={queryClient}>
        <ErrorBoundary onError={onError}>{children}</ErrorBoundary>
      </QueryClientProvider>
    );
  };
}

/**
 * Waits for the given time, so that requests the query might make have been made.
 * @param ms - Milliseconds.
 */
async function wait(ms: number): Promise<void> {
  await act(() => new Promise((resolve) => setTimeout(resolve, ms)));
}

beforeAll(mockGlobalFetch);

beforeEach(() => {
  fetchMock.resetMocks();
  apiRequestParams = undefined;
  catalog = "dcp1";
  entityListType = "projects";
  filterState = [];
  filesFilterState = [];
  token = TOKEN;
});

describe("useQueryKey", () => {
  it("holds the catalog, whether the user is signed in, and the filters", () => {
    filterState = [{ categoryKey: "organ", value: ["brain"] }];

    const { result } = renderHook(() => useQueryKey(entityListType));

    expect(result.current).toStrictEqual([
      "summary",
      "dcp1",
      true,
      filterState,
    ]);
  });

  it("replaces the user's value with the entity's request filter on its category", () => {
    apiRequestParams = {
      filters: [{ categoryKey: "accessible", value: [true] }],
    };
    filterState = [
      { categoryKey: "accessible", value: [false] },
      { categoryKey: "organ", value: ["brain"] },
    ];

    const { result } = renderHook(() => useQueryKey(entityListType));

    expect(result.current[3]).toEqual([
      { categoryKey: "organ", value: ["brain"] },
      { categoryKey: "accessible", value: [true] },
    ]);
  });

  it("appends the search params when they're given", () => {
    const { result } = renderHook(() =>
      useQueryKey(entityListType, REGISTERED),
    );

    expect(result.current).toEqual(["summary", "dcp1", true, [], REGISTERED]);
  });
});

describe("useQueryKey on a tab switch", () => {
  it("holds the page entity's filters, not the selected tab's copy", () => {
    filterState = [{ categoryKey: "organ", value: ["brain"] }];
    filesFilterState = [{ categoryKey: "fileFormat", value: ["bam"] }];
    entityListType = "files";

    const { result } = renderHook(() => useQueryKey(entityListType));

    expect(result.current[3]).toEqual(filesFilterState);
  });

  it("is unchanged between entities that share a filter group", () => {
    filterState = [{ categoryKey: "organ", value: ["brain"] }];

    const { rerender, result } = renderHook(() => useQueryKey(entityListType));
    const projectsKey = result.current;
    entityListType = "samples";
    rerender();

    expect(result.current).toEqual(projectsKey);
  });
});

describe("useQuery", () => {
  it("requests the summary with the catalog, the filters and the token", async () => {
    fetchMock.mockResponseOnce(responseBody(1));
    filterState = [{ categoryKey: "organ", value: ["brain"] }];

    const { result } = renderHook(() => useQuery(API_PATH, entityListType), {
      wrapper: makeWrapper(),
    });

    await waitFor(() => expect(result.current.data).toEqual({ donorCount: 1 }));
    const [request] = getRequests();
    expect(request.url).toBe(
      summaryUrl({
        catalog: "dcp1",
        filters: JSON.stringify({ organ: { is: ["brain"] } }),
      }),
    );
    expect(request.headers.get("Authorization")).toBe(`Bearer ${TOKEN}`);
  });

  it("requests the summary with the entity's request filter in place of the user's value on its category", async () => {
    fetchMock.mockResponseOnce(responseBody(1));
    apiRequestParams = {
      filters: [{ categoryKey: "accessible", value: [true] }],
    };
    filterState = [{ categoryKey: "accessible", value: [false] }];

    const { result } = renderHook(() => useQuery(API_PATH, entityListType), {
      wrapper: makeWrapper(),
    });

    await waitFor(() => expect(result.current.isSuccess).toBe(true));
    expect(getRequests()[0].url).toBe(
      summaryUrl({
        catalog: "dcp1",
        filters: JSON.stringify({ accessible: { is: [true] } }),
      }),
    );
  });

  it("requests the summary without a catalog when there is none", async () => {
    fetchMock.mockResponseOnce(responseBody(1));
    catalog = undefined;

    const { result } = renderHook(() => useQuery(API_PATH, entityListType), {
      wrapper: makeWrapper(),
    });

    await waitFor(() => expect(result.current.isSuccess).toBe(true));
    expect(getRequests()[0].url).toBe(summaryUrl({ filters: "{}" }));
  });

  it("requests the summary again when the filters change", async () => {
    fetchMock.mockResponse(responseBody(1));

    const { rerender, result } = renderHook(
      () => useQuery(API_PATH, entityListType),
      {
        wrapper: makeWrapper(),
      },
    );
    await waitFor(() => expect(result.current.isSuccess).toBe(true));

    filterState = [{ categoryKey: "organ", value: ["brain"] }];
    rerender();

    await waitFor(() => expect(getRequests()).toHaveLength(2));
    expect(getRequests()[1].url).toBe(
      summaryUrl({
        catalog: "dcp1",
        filters: JSON.stringify({ organ: { is: ["brain"] } }),
      }),
    );
  });

  it("requests the summary once, with the new entity's filters, on a switch to an entity in another filter group", async () => {
    fetchMock.mockResponse(responseBody(1));
    filterState = [{ categoryKey: "organ", value: ["brain"] }];
    filesFilterState = [{ categoryKey: "fileFormat", value: ["bam"] }];

    const { rerender, result } = renderHook(
      () => useQuery(API_PATH, entityListType),
      {
        wrapper: makeWrapper(),
      },
    );
    await waitFor(() => expect(result.current.isSuccess).toBe(true));
    entityListType = "files";
    rerender();

    await waitFor(() => expect(getRequests()).toHaveLength(2));
    await wait(50);
    expect(getRequests()).toHaveLength(2);
    expect(getRequests()[1].url).toBe(
      summaryUrl({
        catalog: "dcp1",
        filters: JSON.stringify({ fileFormat: { is: ["bam"] } }),
      }),
    );
  });

  it("requests the summary again when the catalog changes, and returns nothing while it loads", async () => {
    const pending: Deferred[] = [];
    fetchMock.mockResponse(
      () => new Promise<string>((resolve) => pending.push({ resolve })),
    );

    const { rerender, result } = renderHook(
      () => useQuery(API_PATH, entityListType),
      {
        wrapper: makeWrapper(),
      },
    );
    await waitFor(() => expect(pending).toHaveLength(1));
    pending[0].resolve(responseBody(1));
    await waitFor(() => expect(result.current.data).toEqual({ donorCount: 1 }));

    catalog = "dcp2";
    rerender();

    await waitFor(() => expect(getRequests()).toHaveLength(2));
    expect(getRequests()[1].url).toBe(
      summaryUrl({ catalog: "dcp2", filters: "{}" }),
    );
    expect(result.current.data).toBeUndefined();

    pending[1].resolve(responseBody(2));
    await waitFor(() => expect(result.current.data).toEqual({ donorCount: 2 }));
  });

  it("requests the summary again when the user signs in, with the token", async () => {
    fetchMock.mockResponse(responseBody(1));
    token = undefined;

    const { rerender, result } = renderHook(
      () => useQuery(API_PATH, entityListType),
      {
        wrapper: makeWrapper(),
      },
    );
    await waitFor(() => expect(result.current.isSuccess).toBe(true));

    token = TOKEN;
    rerender();

    await waitFor(() => expect(getRequests()).toHaveLength(2));
    const [signedOut, signedIn] = getRequests();
    expect(signedOut.headers.has("Authorization")).toBe(false);
    expect(signedIn.headers.get("Authorization")).toBe(`Bearer ${TOKEN}`);
  });

  it("doesn't request the summary again when the token is refreshed for the same user", async () => {
    fetchMock.mockResponse(responseBody(1));

    const { rerender, result } = renderHook(
      () => useQuery(API_PATH, entityListType),
      {
        wrapper: makeWrapper(),
      },
    );
    await waitFor(() => expect(result.current.isSuccess).toBe(true));

    token = "refreshed-token";
    rerender();
    await wait(50);

    expect(getRequests()).toHaveLength(1);
  });

  it("returns the previous summary while the next one loads", async () => {
    const pending: Deferred[] = [];
    fetchMock.mockResponse(
      () => new Promise<string>((resolve) => pending.push({ resolve })),
    );

    const { rerender, result } = renderHook(
      () => useQuery(API_PATH, entityListType),
      {
        wrapper: makeWrapper(),
      },
    );
    await waitFor(() => expect(pending).toHaveLength(1));
    pending[0].resolve(responseBody(1));
    await waitFor(() => expect(result.current.data).toEqual({ donorCount: 1 }));

    filterState = [{ categoryKey: "organ", value: ["brain"] }];
    rerender();
    await waitFor(() => expect(pending).toHaveLength(2));

    expect(result.current.isPlaceholderData).toBe(true);
    expect(result.current.data).toEqual({ donorCount: 1 });

    pending[1].resolve(responseBody(2));
    await waitFor(() => expect(result.current.data).toEqual({ donorCount: 2 }));
  });

  it("doesn't request the summary again on a switch to an entity with the same filters", async () => {
    fetchMock.mockResponse(responseBody(1));

    const { rerender, result } = renderHook(
      () => useQuery(API_PATH, entityListType),
      { wrapper: makeWrapper() },
    );
    await waitFor(() => expect(result.current.isSuccess).toBe(true));
    // A tab switch keeps the summary mounted, with the new entity.
    entityListType = "samples";
    rerender();

    expect(result.current.data).toEqual({ donorCount: 1 });
    await wait(50);
    expect(getRequests()).toHaveLength(1);
  });

  it("keeps the previous entity's counts while the next entity's summary loads", async () => {
    const pending: Deferred[] = [];
    fetchMock.mockResponse(
      () => new Promise<string>((resolve) => pending.push({ resolve })),
    );
    filesFilterState = [{ categoryKey: "fileFormat", value: ["bam"] }];

    const { rerender, result } = renderHook(
      () => useQuery(API_PATH, entityListType),
      { wrapper: makeWrapper() },
    );
    await waitFor(() => expect(pending).toHaveLength(1));
    pending[0].resolve(responseBody(1));
    await waitFor(() => expect(result.current.data).toEqual({ donorCount: 1 }));

    entityListType = "files";
    rerender();
    await waitFor(() => expect(pending).toHaveLength(2));

    expect(result.current.isPlaceholderData).toBe(true);
    expect(result.current.data).toEqual({ donorCount: 1 });

    pending[1].resolve(responseBody(2));
    await waitFor(() => expect(result.current.data).toEqual({ donorCount: 2 }));
  });

  it("doesn't request an entity's summary again on a switch away and back", async () => {
    fetchMock.mockResponses(responseBody(1), responseBody(2));
    filesFilterState = [{ categoryKey: "fileFormat", value: ["bam"] }];

    const { rerender, result } = renderHook(
      () => useQuery(API_PATH, entityListType),
      // The app's client keeps a query with nothing using it for no time; the summary keeps its own cache time.
      { wrapper: makeWrapper(jest.fn(), makeAppQueryClient()) },
    );
    await waitFor(() => expect(result.current.data).toEqual({ donorCount: 1 }));
    entityListType = "files";
    rerender();
    await waitFor(() => expect(result.current.data).toEqual({ donorCount: 2 }));
    // Longer than a query with no cache time stays after nothing uses it.
    await wait(50);

    entityListType = "projects";
    rerender();

    expect(result.current.data).toEqual({ donorCount: 1 });
    await wait(50);
    expect(getRequests()).toHaveLength(2);
  });

  it("shares its summary with useGetSummaryQueryData, with one request", async () => {
    fetchMock.mockResponse(responseBody(1));

    const { result } = renderHook(
      () => {
        useQuery(API_PATH, entityListType);
        return useGetSummaryQueryData(entityListType);
      },
      {
        wrapper: makeWrapper(),
      },
    );

    await waitFor(() => expect(result.current).toEqual({ donorCount: 1 }));
    expect(getRequests()).toHaveLength(1);
  });

  it("throws a failed request to the error boundary as a DataExplorerError", async () => {
    jest.spyOn(console, "error").mockImplementation(() => undefined);
    fetchMock.mockResponseOnce("", { status: 500 });
    const onError = jest.fn<(error: Error) => void>();

    renderHook(() => useQuery(API_PATH, entityListType), {
      wrapper: makeWrapper(onError),
    });

    await waitFor(() => expect(onError).toHaveBeenCalled());
    const [error] = onError.mock.calls[0];
    expect(error).toBeInstanceOf(DataExplorerError);
    expect((error as InstanceType<typeof DataExplorerError>).statusCode).toBe(
      500,
    );
    expect(getRequests()).toHaveLength(1);
  });

  it("requests the summary while the browser reports being offline", async () => {
    fetchMock.mockResponseOnce(responseBody(1));
    onlineManager.setOnline(false);

    try {
      const { result } = renderHook(() => useQuery(API_PATH, entityListType), {
        wrapper: makeWrapper(),
      });

      await waitFor(() =>
        expect(result.current.data).toEqual({ donorCount: 1 }),
      );
      expect(getRequests()).toHaveLength(1);
    } finally {
      onlineManager.setOnline(true);
    }
  });

  // E.g. the error page's "To Homepage", then back to the same explore page.
  it("requests a failed summary again when it is next used", async () => {
    jest.spyOn(console, "error").mockImplementation(() => undefined);
    fetchMock.mockResponseOnce("", { status: 500 });
    fetchMock.mockResponseOnce(responseBody(2));
    const onError = jest.fn<(error: Error) => void>();
    const queryClient = new QueryClient();

    const { unmount } = renderHook(() => useQuery(API_PATH, entityListType), {
      wrapper: makeWrapper(onError, queryClient),
    });
    await waitFor(() => expect(onError).toHaveBeenCalled());
    unmount();
    await waitFor(() =>
      expect(queryClient.getQueryCache().getAll()).toHaveLength(0),
    );

    const { result } = renderHook(() => useQuery(API_PATH, entityListType), {
      wrapper: makeWrapper(jest.fn(), queryClient),
    });

    await waitFor(() => expect(result.current.data).toEqual({ donorCount: 2 }));
    expect(getRequests()).toHaveLength(2);
  });
});

describe("useQuery under an app query client whose defaults differ", () => {
  it("doesn't retry a failed request", async () => {
    jest.spyOn(console, "error").mockImplementation(() => undefined);
    fetchMock.mockResponse("", { status: 500 });
    const onError = jest.fn<(error: Error) => void>();

    renderHook(() => useQuery(API_PATH, entityListType), {
      wrapper: makeWrapper(onError, makeAppQueryClient()),
    });

    await waitFor(() => expect(onError).toHaveBeenCalled());
    expect(getRequests()).toHaveLength(1);
  });

  it("doesn't request the summary again when the window regains focus", async () => {
    fetchMock.mockResponse(responseBody(1));

    try {
      const { result } = renderHook(() => useQuery(API_PATH, entityListType), {
        wrapper: makeWrapper(jest.fn(), makeAppQueryClient()),
      });
      await waitFor(() => expect(result.current.isSuccess).toBe(true));

      act(() => {
        focusManager.setFocused(false);
        focusManager.setFocused(true);
      });
      await wait(50);

      expect(getRequests()).toHaveLength(1);
    } finally {
      focusManager.setFocused(undefined);
    }
  });

  it("doesn't request the summary again when the browser reconnects", async () => {
    fetchMock.mockResponse(responseBody(1));

    try {
      const { result } = renderHook(() => useQuery(API_PATH, entityListType), {
        wrapper: makeWrapper(jest.fn(), makeAppQueryClient()),
      });
      await waitFor(() => expect(result.current.isSuccess).toBe(true));

      act(() => {
        onlineManager.setOnline(false);
        onlineManager.setOnline(true);
      });
      await wait(50);

      expect(getRequests()).toHaveLength(1);
    } finally {
      onlineManager.setOnline(true);
    }
  });

  it("doesn't request the summary again on the app's refetch interval", async () => {
    fetchMock.mockResponse(responseBody(1));

    const { result } = renderHook(() => useQuery(API_PATH, entityListType), {
      wrapper: makeWrapper(jest.fn(), makeAppQueryClient()),
    });
    await waitFor(() => expect(result.current.isSuccess).toBe(true));
    await wait(60);

    expect(getRequests()).toHaveLength(1);
  });

  it("requests the summary while the browser reports being offline", async () => {
    fetchMock.mockResponseOnce(responseBody(1));
    onlineManager.setOnline(false);

    try {
      const { result } = renderHook(() => useQuery(API_PATH, entityListType), {
        wrapper: makeWrapper(jest.fn(), makeAppQueryClient()),
      });

      await waitFor(() => expect(result.current.isSuccess).toBe(true));
      expect(getRequests()).toHaveLength(1);
    } finally {
      onlineManager.setOnline(true);
    }
  });

  it("doesn't request a cached summary again when it is shown again", async () => {
    fetchMock.mockResponse(responseBody(1));
    const queryClient = makeAppQueryClient();

    const { result } = renderHook(() => useQuery(API_PATH, entityListType), {
      wrapper: makeWrapper(jest.fn(), queryClient),
    });
    await waitFor(() => expect(result.current.isSuccess).toBe(true));

    renderHook(() => useQuery(API_PATH, entityListType), {
      wrapper: makeWrapper(jest.fn(), queryClient),
    });

    await wait(50);
    expect(getRequests()).toHaveLength(1);
  });

  it("requests a failed summary again when it is next used", async () => {
    jest.spyOn(console, "error").mockImplementation(() => undefined);
    fetchMock.mockResponseOnce("", { status: 500 });
    fetchMock.mockResponseOnce(responseBody(2));
    const onError = jest.fn<(error: Error) => void>();
    const queryClient = makeAppQueryClient();

    const { unmount } = renderHook(() => useQuery(API_PATH, entityListType), {
      wrapper: makeWrapper(onError, queryClient),
    });
    await waitFor(() => expect(onError).toHaveBeenCalled());
    unmount();
    await waitFor(() =>
      expect(queryClient.getQueryCache().getAll()).toHaveLength(0),
    );

    const { result } = renderHook(() => useQuery(API_PATH, entityListType), {
      wrapper: makeWrapper(jest.fn(), queryClient),
    });

    await waitFor(() => expect(result.current.data).toEqual({ donorCount: 2 }));
    expect(getRequests()).toHaveLength(2);
  });
});

describe("useQuery with options", () => {
  it("adds the search params to the request, after the catalog and the filters", async () => {
    fetchMock.mockResponseOnce(responseBody(2));

    const { result } = renderHook(
      () => useQuery(API_PATH, entityListType, { searchParams: REGISTERED }),
      { wrapper: makeWrapper() },
    );

    await waitFor(() => expect(result.current.data).toEqual({ donorCount: 2 }));
    expect(getRequests()[0].url).toBe(
      summaryUrl({ catalog: "dcp1", filters: "{}", registered_access: "1" }),
    );
  });

  it("keeps the summaries with and without search params apart, each read by useGetSummaryQueryData", async () => {
    fetchMock.mockResponse((request) =>
      Promise.resolve(responseBody(isRegistered(request.url) ? 2 : 1)),
    );

    const { result } = renderHook(
      () => {
        useQuery(API_PATH, entityListType);
        useQuery(API_PATH, entityListType, { searchParams: REGISTERED });
        return {
          normal: useGetSummaryQueryData(entityListType),
          registered: useGetSummaryQueryData(entityListType, REGISTERED),
        };
      },
      { wrapper: makeWrapper() },
    );

    await waitFor(() =>
      expect(result.current).toEqual({
        normal: { donorCount: 1 },
        registered: { donorCount: 2 },
      }),
    );
    const urls = getRequests().map((request) => request.url);
    expect(urls).toHaveLength(2);
    expect(urls.filter(isRegistered)).toHaveLength(1);
  });

  it("makes no request and returns nothing when it isn't enabled", async () => {
    fetchMock.mockResponse(responseBody(1));

    const { result } = renderHook(
      () => {
        useQuery(API_PATH, entityListType);
        const registeredQuery = useQuery(API_PATH, entityListType, {
          enabled: false,
          searchParams: REGISTERED,
        });
        return {
          normal: useGetSummaryQueryData(entityListType),
          registered: useGetSummaryQueryData(entityListType, REGISTERED),
          registeredQuery: registeredQuery.data,
        };
      },
      { wrapper: makeWrapper() },
    );

    await waitFor(() =>
      expect(result.current.normal).toEqual({ donorCount: 1 }),
    );
    await wait(50);
    expect(getRequests()).toHaveLength(1);
    expect(isRegistered(getRequests()[0].url)).toBe(false);
    expect(result.current.registered).toBeUndefined();
    expect(result.current.registeredQuery).toBeUndefined();
  });

  it("returns nothing, not the signed-in summary, when the user signs out and it isn't enabled", async () => {
    fetchMock.mockResponse(responseBody(2));
    let enabled = true;

    const { rerender, result } = renderHook(
      () => ({
        query: useQuery(API_PATH, entityListType, {
          enabled,
          searchParams: REGISTERED,
        }).data,
        reader: useGetSummaryQueryData(entityListType, REGISTERED),
      }),
      { wrapper: makeWrapper() },
    );
    await waitFor(() =>
      expect(result.current).toEqual({
        query: { donorCount: 2 },
        reader: { donorCount: 2 },
      }),
    );

    enabled = false;
    token = undefined;
    rerender();

    expect(result.current).toEqual({ query: undefined, reader: undefined });
    await wait(50);
    expect(getRequests()).toHaveLength(1);
  });

  it("returns nothing, not the signed-out summary, while the summary loads after a sign-in", async () => {
    const pending: Deferred[] = [];
    fetchMock.mockResponse(
      () => new Promise<string>((resolve) => pending.push({ resolve })),
    );
    token = undefined;

    const { rerender, result } = renderHook(
      () => useQuery(API_PATH, entityListType),
      { wrapper: makeWrapper() },
    );
    await waitFor(() => expect(pending).toHaveLength(1));
    pending[0].resolve(responseBody(1));
    await waitFor(() => expect(result.current.data).toEqual({ donorCount: 1 }));

    token = TOKEN;
    rerender();
    await waitFor(() => expect(pending).toHaveLength(2));

    expect(result.current.data).toBeUndefined();

    pending[1].resolve(responseBody(2));
    await waitFor(() => expect(result.current.data).toEqual({ donorCount: 2 }));
  });

  it("returns nothing, not the summary without search params, while the summary with them loads", async () => {
    const pending: Deferred[] = [];
    fetchMock.mockResponse(
      () => new Promise<string>((resolve) => pending.push({ resolve })),
    );
    const { rerender, result } = renderHook(
      ({ searchParams }: { searchParams?: typeof REGISTERED }) =>
        useQuery(API_PATH, entityListType, { searchParams }),
      { initialProps: {}, wrapper: makeWrapper() },
    );
    await waitFor(() => expect(pending).toHaveLength(1));
    pending[0].resolve(responseBody(1));
    await waitFor(() => expect(result.current.data).toEqual({ donorCount: 1 }));

    rerender({ searchParams: REGISTERED });
    await waitFor(() => expect(pending).toHaveLength(2));

    expect(result.current.data).toBeUndefined();

    pending[1].resolve(responseBody(2));
    await waitFor(() => expect(result.current.data).toEqual({ donorCount: 2 }));
  });
});

/**
 * Returns true if the request URL asks for the registered summary.
 * @param url - Request URL.
 * @returns True if the URL has `registered_access=1`.
 */
function isRegistered(url: string): boolean {
  return new URL(url).searchParams.get("registered_access") === "1";
}
