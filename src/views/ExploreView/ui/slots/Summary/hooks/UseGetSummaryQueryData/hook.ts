import { useQueryClient } from "@tanstack/react-query";
import { useCallback, useState, useSyncExternalStore } from "react";
import { useQueryKey } from "../../query/useQueryKey";

/**
 * Returns the summary that the summary slot's `Summary` fetched from the given path for the current catalog, filters
 * and signed-in state,
 * read from the app's query client, and re-renders when it arrives or changes. Makes no request and doesn't observe the
 * summary query, so only `Summary` sets the query's settings. While the next summary loads, for example after a filter
 * change, returns the previous summary, as the summary bar keeps showing the previous counts. Returns undefined until
 * the first summary arrives, and on a page that doesn't place `Summary`. Needs the app's QueryClientProvider. For components
 * other than the summary bar, such as an app's table cell.
 * @typeParam R - The app's summary response type; the cached response is not checked against it.
 * @param apiPath - Path of the summary endpoint, as passed to `Summary`, e.g. `index/summary`.
 * @returns The cached summary response, or undefined.
 */
export const useGetSummaryQueryData = <R>(apiPath: string): R | undefined => {
  const queryClient = useQueryClient();
  const queryKey = useQueryKey(apiPath);
  const subscribe = useCallback(
    (onStoreChange: () => void): (() => void) =>
      queryClient.getQueryCache().subscribe(onStoreChange),
    [queryClient],
  );
  const getSnapshot = (): R | undefined =>
    queryClient.getQueryData<R>(queryKey);
  // The same snapshot on the server: React throws while rendering on the server without one.
  const data = useSyncExternalStore(subscribe, getSnapshot, getSnapshot);
  // The last summary that arrived, returned while the next one loads.
  const [previous, setPrevious] = useState<R | undefined>(data);
  if (data !== undefined && data !== previous) setPrevious(data);
  return data ?? previous;
};
