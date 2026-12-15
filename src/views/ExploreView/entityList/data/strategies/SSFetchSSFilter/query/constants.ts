import type { QueryObserverOptions } from "@tanstack/react-query";

/**
 * The entity list query's settings, set on the query so the app's query client defaults never apply to it. The query
 * uses the app's query client, from a QueryClientProvider in the app. Each strategy keeps its own copy of these
 * settings rather than sharing them with SSFetchCSFilter: each strategy is set up on its own, so an app that only needs one
 * of them gets just that one, and changing one strategy's settings doesn't change the other's.
 * - `gcTime: 0`: responses aren't cached; explore state holds the response, and each query is requested when it is used.
 * A failed query is removed once nothing uses it, so it is requested again when the list is next shown.
 * - `networkMode: "always"`: requests go to ky even when the browser reports being offline; a paused query would show
 * the previous response's rows as loaded.
 * - `refetchInterval: false`, `refetchOnReconnect: false` and `refetchOnWindowFocus: false`: the list isn't requested
 * again on a timer, on reconnecting or on refocusing. The app's client is mounted, so it subscribes to focus and online
 * events.
 * - `refetchOnMount: true` and `staleTime: 0`: a list that is shown again is requested again, even while another
 * component still uses its query.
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
