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
import type { SiteConfig } from "../src/config/entities";
import type { ExploreState } from "../src/providers/exploreState";
import { getRequests, mockGlobalFetch } from "./utils/fetchMock";

type TestSiteConfig = Pick<SiteConfig, "dataSource" | "kyOptions">;

const SITE_CONFIG: TestSiteConfig = {
  dataSource: { url: "https://service.azul.data/" },
  // jsdom has no `AbortSignal.any`, so ky would retry a cancelled request into a later test; browsers don't.
  kyOptions: { retry: 0 },
};

const API_PATH = "index/summary";
const SUMMARY_URL = `https://service.azul.data/${API_PATH}`;
const TOKEN = "test-token";

let catalog: string | undefined;
let filterState: ExploreState["filterState"];
let token: string | undefined;

jest.unstable_mockModule("../src/config/config", () => ({
  // `getConfig` is mocked with only the relevant parts of the site config included in the return value
  getConfig: jest.fn((): TestSiteConfig => SITE_CONFIG),
}));
jest.unstable_mockModule("../src/hooks/useCatalog", () => ({
  useCatalog: jest.fn(() => catalog),
}));
jest.unstable_mockModule("../src/hooks/authentication/token/useToken", () => ({
  useToken: jest.fn(() => ({ token })),
}));
jest.unstable_mockModule("../src/hooks/useExploreState", () => ({
  useExploreState: jest.fn(() => ({
    exploreDispatch: jest.fn(),
    exploreState: { filterState },
  })),
}));

const { useQuery } =
  await import("../src/views/ExploreView/ui/slots/Summary/query/useQuery");
const { useQueryKey } =
  await import("../src/views/ExploreView/ui/slots/Summary/query/useQueryKey");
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
        gcTime: Infinity,
        networkMode: "online",
        refetchInterval: 20,
        refetchOnMount: false,
        refetchOnReconnect: true,
        refetchOnWindowFocus: true,
        retry: 3,
        retryDelay: 0,
        staleTime: Infinity,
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
  catalog = "dcp1";
  filterState = [];
  token = TOKEN;
});

describe("useQueryKey", () => {
  it("holds the path, the catalog, whether the user is signed in, and the filters", () => {
    filterState = [{ categoryKey: "organ", value: ["brain"] }];

    const { result } = renderHook(() => useQueryKey(API_PATH));

    expect(result.current).toEqual([
      "summary",
      API_PATH,
      "dcp1",
      true,
      filterState,
    ]);
  });
});

describe("useQuery", () => {
  it("requests the summary with the catalog, the filters and the token", async () => {
    fetchMock.mockResponseOnce(responseBody(1));
    filterState = [{ categoryKey: "organ", value: ["brain"] }];

    const { result } = renderHook(() => useQuery(API_PATH), {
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

  it("requests the summary without a catalog when there is none", async () => {
    fetchMock.mockResponseOnce(responseBody(1));
    catalog = undefined;

    const { result } = renderHook(() => useQuery(API_PATH), {
      wrapper: makeWrapper(),
    });

    await waitFor(() => expect(result.current.isSuccess).toBe(true));
    expect(getRequests()[0].url).toBe(summaryUrl({ filters: "{}" }));
  });

  it("requests the summary again when the filters change", async () => {
    fetchMock.mockResponse(responseBody(1));

    const { rerender, result } = renderHook(() => useQuery(API_PATH), {
      wrapper: makeWrapper(),
    });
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

  it("requests the summary from the new path when the path changes", async () => {
    fetchMock.mockResponse(responseBody(1));
    let apiPath = API_PATH;

    const { rerender, result } = renderHook(() => useQuery(apiPath), {
      wrapper: makeWrapper(),
    });
    await waitFor(() => expect(result.current.isSuccess).toBe(true));

    apiPath = "index/other";
    rerender();

    await waitFor(() => expect(getRequests()).toHaveLength(2));
    expect(new URL(getRequests()[1].url).pathname).toBe("/index/other");
  });

  it("requests the summary again when the catalog changes", async () => {
    fetchMock.mockResponse(responseBody(1));

    const { rerender, result } = renderHook(() => useQuery(API_PATH), {
      wrapper: makeWrapper(),
    });
    await waitFor(() => expect(result.current.isSuccess).toBe(true));

    catalog = "dcp2";
    rerender();

    await waitFor(() => expect(getRequests()).toHaveLength(2));
    expect(getRequests()[1].url).toBe(
      summaryUrl({ catalog: "dcp2", filters: "{}" }),
    );
  });

  it("requests the summary again when the user signs in, with the token", async () => {
    fetchMock.mockResponse(responseBody(1));
    token = undefined;

    const { rerender, result } = renderHook(() => useQuery(API_PATH), {
      wrapper: makeWrapper(),
    });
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

    const { rerender, result } = renderHook(() => useQuery(API_PATH), {
      wrapper: makeWrapper(),
    });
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

    const { rerender, result } = renderHook(() => useQuery(API_PATH), {
      wrapper: makeWrapper(),
    });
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

  it("throws a failed request to the error boundary as a DataExplorerError", async () => {
    jest.spyOn(console, "error").mockImplementation(() => undefined);
    fetchMock.mockResponseOnce("", { status: 500 });
    const onError = jest.fn<(error: Error) => void>();

    renderHook(() => useQuery(API_PATH), { wrapper: makeWrapper(onError) });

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
      const { result } = renderHook(() => useQuery(API_PATH), {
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

    const { unmount } = renderHook(() => useQuery(API_PATH), {
      wrapper: makeWrapper(onError, queryClient),
    });
    await waitFor(() => expect(onError).toHaveBeenCalled());
    unmount();
    await waitFor(() =>
      expect(queryClient.getQueryCache().getAll()).toHaveLength(0),
    );

    const { result } = renderHook(() => useQuery(API_PATH), {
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

    renderHook(() => useQuery(API_PATH), {
      wrapper: makeWrapper(onError, makeAppQueryClient()),
    });

    await waitFor(() => expect(onError).toHaveBeenCalled());
    expect(getRequests()).toHaveLength(1);
  });

  it("doesn't request the summary again when the window regains focus", async () => {
    fetchMock.mockResponse(responseBody(1));

    try {
      const { result } = renderHook(() => useQuery(API_PATH), {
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
      const { result } = renderHook(() => useQuery(API_PATH), {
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

    const { result } = renderHook(() => useQuery(API_PATH), {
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
      const { result } = renderHook(() => useQuery(API_PATH), {
        wrapper: makeWrapper(jest.fn(), makeAppQueryClient()),
      });

      await waitFor(() => expect(result.current.isSuccess).toBe(true));
      expect(getRequests()).toHaveLength(1);
    } finally {
      onlineManager.setOnline(true);
    }
  });

  it("requests the summary again when it is shown again while still in use", async () => {
    fetchMock.mockResponse(responseBody(1));
    const queryClient = makeAppQueryClient();

    const { result } = renderHook(() => useQuery(API_PATH), {
      wrapper: makeWrapper(jest.fn(), queryClient),
    });
    await waitFor(() => expect(result.current.isSuccess).toBe(true));

    renderHook(() => useQuery(API_PATH), {
      wrapper: makeWrapper(jest.fn(), queryClient),
    });

    await waitFor(() => expect(getRequests()).toHaveLength(2));
  });

  it("requests a failed summary again when it is next used", async () => {
    jest.spyOn(console, "error").mockImplementation(() => undefined);
    fetchMock.mockResponseOnce("", { status: 500 });
    fetchMock.mockResponseOnce(responseBody(2));
    const onError = jest.fn<(error: Error) => void>();
    const queryClient = makeAppQueryClient();

    const { unmount } = renderHook(() => useQuery(API_PATH), {
      wrapper: makeWrapper(onError, queryClient),
    });
    await waitFor(() => expect(onError).toHaveBeenCalled());
    unmount();
    await waitFor(() =>
      expect(queryClient.getQueryCache().getAll()).toHaveLength(0),
    );

    const { result } = renderHook(() => useQuery(API_PATH), {
      wrapper: makeWrapper(jest.fn(), queryClient),
    });

    await waitFor(() => expect(result.current.data).toEqual({ donorCount: 2 }));
    expect(getRequests()).toHaveLength(2);
  });
});
