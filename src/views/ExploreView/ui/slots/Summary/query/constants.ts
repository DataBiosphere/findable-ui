import type { QueryObserverOptions } from "@tanstack/react-query";

/**
 * The summary query's settings, set on the query so the app's query client defaults never apply to it. The query uses
 * the app's query client, from a QueryClientProvider in the app. The summary has its own settings, apart from the
 * entity list strategies', so changing one doesn't change the other.
 * - `gcTime`: five minutes, TanStack's default. A summary stays cached after `Summary` unmounts, e.g. when a tab switch
 * mounts the entity list again, so a summary for the same filters isn't requested again. `useQuery` removes a failed
 * summary when `Summary` unmounts, so it is requested again when next shown.
 * - `networkMode: "always"`: requests go to ky even when the browser reports being offline.
 * - `refetchInterval: false`, `refetchOnReconnect: false` and `refetchOnWindowFocus: false`: the summary isn't requested
 * again on a timer, on reconnecting or on refocusing. The app's client is mounted, so it subscribes to focus and online
 * events.
 * - `staleTime: Infinity`: the indexed data doesn't change while a page is open, so a summary changes only with its
 * key, and a cached summary is never requested again; a change of path, catalog, signed-in state or
 * filters is a new query. `refetchOnMount: true` requests a summary with no data, e.g. a removed
 * failed one, when it is shown again.
 * - `retry: false`: ky already retries.
 * - `throwOnError: true`: a failed request's error is thrown to the error boundary once the request has settled.
 */
export const QUERY_OPTIONS = {
  gcTime: 5 * 60 * 1000,
  networkMode: "always",
  refetchInterval: false,
  refetchOnMount: true,
  refetchOnReconnect: false,
  refetchOnWindowFocus: false,
  retry: false,
  staleTime: Infinity,
  throwOnError: true,
} as const satisfies Partial<QueryObserverOptions>;
