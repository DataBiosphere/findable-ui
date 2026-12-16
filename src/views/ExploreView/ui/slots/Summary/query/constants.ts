import type { QueryObserverOptions } from "@tanstack/react-query";

/**
 * The summary query's settings, set on the query so the app's query client defaults never apply to it. The query uses
 * the app's query client, from a QueryClientProvider in the app. The summary keeps its own copy of the entity list
 * strategies' settings, so changing one doesn't change the other.
 * - `gcTime: 0`: a summary is removed from the cache once nothing uses it, so it is requested again when next shown.
 * A failed query is removed in the same way.
 * - `networkMode: "always"`: requests go to ky even when the browser reports being offline.
 * - `refetchInterval: false`, `refetchOnReconnect: false` and `refetchOnWindowFocus: false`: the summary isn't requested
 * again on a timer, on reconnecting or on refocusing. The app's client is mounted, so it subscribes to focus and online
 * events.
 * - `refetchOnMount: true` and `staleTime: 0`: a summary that is shown again is requested again.
 * - `retry: false`: ky already retries.
 * - `throwOnError: true`: a failed request's error is thrown to the error boundary once the request has settled.
 */
export const QUERY_OPTIONS = {
  gcTime: 0,
  networkMode: "always",
  refetchInterval: false,
  refetchOnMount: true,
  refetchOnReconnect: false,
  refetchOnWindowFocus: false,
  retry: false,
  staleTime: 0,
  throwOnError: true,
} as const satisfies Partial<QueryObserverOptions>;
