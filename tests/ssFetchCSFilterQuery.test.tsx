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
import { getRequests, mockGlobalFetch } from "./utils/fetchMock";

type TestSiteConfig = Pick<SiteConfig, "dataSource" | "kyOptions">;

const SITE_CONFIG: TestSiteConfig = {
  dataSource: { url: "https://service.data/" },
  // jsdom has no `AbortSignal.any`, so ky would retry a cancelled request into a later test; browsers don't.
  kyOptions: { retry: 0 },
};

const API_PATH = "https://service.data/atlases";
const TOKEN = "test-token";

let token: string | undefined;

jest.unstable_mockModule("../src/config/config", () => ({
  // `getConfig` is mocked with only the relevant parts of the site config included in the return value
  getConfig: jest.fn((): TestSiteConfig => SITE_CONFIG),
}));
jest.unstable_mockModule("../src/hooks/authentication/token/useToken", () => ({
  useToken: jest.fn(() => ({ token })),
}));
jest.unstable_mockModule("../src/hooks/useConfig", () => ({
  useConfig: jest.fn(() => ({
    config: {
      entities: [
        { apiPath: API_PATH, route: "atlases" },
        { route: "platforms" }, // Client-side fetched: no API path.
      ],
    },
  })),
}));

const { useQuery } =
  await import("../src/views/ExploreView/entityList/data/strategies/SSFetchCSFilter/query/useQuery");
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
 * Creates an app query client whose defaults all differ from the entity list query's settings.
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

/**
 * Returns a response body listing the given entity IDs.
 * @param ids - Entity IDs.
 * @returns Response body.
 */
function responseBody(...ids: string[]): string {
  return JSON.stringify(ids.map((id) => ({ id })));
}

beforeAll(mockGlobalFetch);

beforeEach(() => {
  fetchMock.resetMocks();
  token = undefined;
});

describe("useQuery", () => {
  it("keeps the current query's response when a request made before signing in resolves last", async () => {
    // Responses resolve when the test says so, in request order.
    const pending: Deferred[] = [];
    fetchMock.mockResponse(
      () => new Promise<string>((resolve) => pending.push({ resolve })),
    );

    // The list is requested while signed out.
    const { rerender, result } = renderHook(() => useQuery("atlases"), {
      wrapper: makeWrapper(),
    });
    await waitFor(() => expect(pending).toHaveLength(1));

    // The user signs in before the list arrives: the list is requested again with the token.
    token = TOKEN;
    rerender();
    await waitFor(() => expect(pending).toHaveLength(2));
    const [signedOutRequest, signedInRequest] = getRequests();
    expect(signedOutRequest.headers.get("Authorization")).toBeNull();
    expect(signedInRequest.headers.get("Authorization")).toBe(
      `Bearer ${TOKEN}`,
    );

    // The earlier request is cancelled.
    await waitFor(() => expect(signedOutRequest.signal.aborted).toBe(true));
    expect(signedInRequest.signal.aborted).toBe(false);

    // The signed-in response arrives first.
    pending[1].resolve(responseBody("signed-in"));
    await waitFor(() =>
      expect(result.current.data).toEqual([{ id: "signed-in" }]),
    );

    // The signed-out response arrives last, and is not shown.
    await act(async () => {
      pending[0].resolve(responseBody("signed-out"));
      await new Promise((resolve) => setTimeout(resolve, 50));
    });
    expect(result.current.data).toEqual([{ id: "signed-in" }]);
    expect(result.current.isFetching).toBe(false);
  });

  it("requests the API path with the token, and returns the entities of a response keyed by entity ID", async () => {
    token = TOKEN;
    fetchMock.mockResponseOnce(
      JSON.stringify({ a: { id: "a" }, b: { id: "b" } }),
    );

    const { result } = renderHook(() => useQuery("atlases"), {
      wrapper: makeWrapper(),
    });

    await waitFor(() =>
      expect(result.current.data).toEqual([{ id: "a" }, { id: "b" }]),
    );
    const [request] = getRequests();
    expect(request.url).toBe(API_PATH);
    expect(request.headers.get("Authorization")).toBe(`Bearer ${TOKEN}`);
  });

  it("doesn't request the list again when the token is refreshed", async () => {
    token = TOKEN;
    fetchMock.mockResponseOnce(responseBody("a"));

    const { rerender, result } = renderHook(() => useQuery("atlases"), {
      wrapper: makeWrapper(),
    });
    await waitFor(() => expect(result.current.data).toEqual([{ id: "a" }]));

    token = "refreshed-token";
    rerender();

    expect(result.current.data).toEqual([{ id: "a" }]);
    expect(result.current.isFetching).toBe(false);
    expect(getRequests()).toHaveLength(1);
  });

  // E.g. a client-side fetched entity list still selected while the page changes to this one.
  it("doesn't request an entity list with no API path", async () => {
    const { result } = renderHook(() => useQuery("platforms"), {
      wrapper: makeWrapper(),
    });

    await new Promise((resolve) => setTimeout(resolve, 50));
    expect(getRequests()).toHaveLength(0);
    expect(result.current.data).toBeUndefined();
    expect(result.current.isFetching).toBe(false);
  });

  it("throws a failed request to the error boundary as a DataExplorerError", async () => {
    jest.spyOn(console, "error").mockImplementation(() => undefined);
    fetchMock.mockResponseOnce("", { status: 404 });
    const onError = jest.fn<(error: Error) => void>();

    renderHook(() => useQuery("atlases"), { wrapper: makeWrapper(onError) });

    await waitFor(() => expect(onError).toHaveBeenCalled());
    const [error] = onError.mock.calls[0];
    expect(error).toBeInstanceOf(DataExplorerError);
    expect((error as InstanceType<typeof DataExplorerError>).statusCode).toBe(
      404,
    );
    expect(getRequests()).toHaveLength(1);
  });

  it("requests the list while the browser reports being offline", async () => {
    fetchMock.mockResponseOnce(responseBody("offline"));
    onlineManager.setOnline(false);

    try {
      const { result } = renderHook(() => useQuery("atlases"), {
        wrapper: makeWrapper(),
      });

      await waitFor(() =>
        expect(result.current.data).toEqual([{ id: "offline" }]),
      );
      expect(getRequests()).toHaveLength(1);
    } finally {
      onlineManager.setOnline(true);
    }
  });

  // E.g. the error page's "To Homepage", then back to the same explore page.
  it("requests a failed query again when it is next used", async () => {
    jest.spyOn(console, "error").mockImplementation(() => undefined);
    fetchMock.mockResponseOnce("", { status: 404 });
    fetchMock.mockResponseOnce(responseBody("recovered"));
    const onError = jest.fn<(error: Error) => void>();
    const queryClient = new QueryClient();

    const { unmount } = renderHook(() => useQuery("atlases"), {
      wrapper: makeWrapper(onError, queryClient),
    });
    await waitFor(() => expect(onError).toHaveBeenCalled());
    unmount();
    await waitFor(() =>
      expect(queryClient.getQueryCache().getAll()).toHaveLength(0),
    );

    const { result } = renderHook(() => useQuery("atlases"), {
      wrapper: makeWrapper(jest.fn(), queryClient),
    });

    await waitFor(() =>
      expect(result.current.data).toEqual([{ id: "recovered" }]),
    );
    expect(getRequests()).toHaveLength(2);
  });

  it("throws without a QueryClientProvider", () => {
    jest.spyOn(console, "error").mockImplementation(() => undefined);

    expect(() => renderHook(() => useQuery("atlases"))).toThrow(
      "No QueryClient set",
    );
  });
});

describe("useQuery under an app query client whose defaults differ", () => {
  it("doesn't retry a failed request", async () => {
    jest.spyOn(console, "error").mockImplementation(() => undefined);
    fetchMock.mockResponse("", { status: 404 });
    const onError = jest.fn<(error: Error) => void>();

    renderHook(() => useQuery("atlases"), {
      wrapper: makeWrapper(onError, makeAppQueryClient()),
    });

    await waitFor(() => expect(onError).toHaveBeenCalled());
    expect(getRequests()).toHaveLength(1);
  });

  it("doesn't request the list again when the window regains focus", async () => {
    fetchMock.mockResponse(responseBody("ok"));

    try {
      const { result } = renderHook(() => useQuery("atlases"), {
        wrapper: makeWrapper(jest.fn(), makeAppQueryClient()),
      });
      await waitFor(() => expect(result.current.data).toEqual([{ id: "ok" }]));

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

  it("doesn't request the list again when the browser reconnects", async () => {
    fetchMock.mockResponse(responseBody("ok"));

    try {
      const { result } = renderHook(() => useQuery("atlases"), {
        wrapper: makeWrapper(jest.fn(), makeAppQueryClient()),
      });
      await waitFor(() => expect(result.current.data).toEqual([{ id: "ok" }]));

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

  it("doesn't request the list again on the app's refetch interval", async () => {
    fetchMock.mockResponse(responseBody("ok"));

    const { result } = renderHook(() => useQuery("atlases"), {
      wrapper: makeWrapper(jest.fn(), makeAppQueryClient()),
    });
    await waitFor(() => expect(result.current.data).toEqual([{ id: "ok" }]));
    await wait(60);

    expect(getRequests()).toHaveLength(1);
  });

  it("requests the list again when it is shown again while still in use", async () => {
    fetchMock.mockResponse(responseBody("ok"));
    const queryClient = makeAppQueryClient();

    const { result } = renderHook(() => useQuery("atlases"), {
      wrapper: makeWrapper(jest.fn(), queryClient),
    });
    await waitFor(() => expect(result.current.data).toEqual([{ id: "ok" }]));

    renderHook(() => useQuery("atlases"), {
      wrapper: makeWrapper(jest.fn(), queryClient),
    });

    await waitFor(() => expect(getRequests()).toHaveLength(2));
  });
});
