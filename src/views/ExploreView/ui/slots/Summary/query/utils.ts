import type { QueryClient } from "@tanstack/react-query";
import type { QueryKey } from "./types";

/**
 * Returns an effect cleanup that removes the summary query from the cache if it failed. TanStack doesn't request a
 * failed query again when it is next shown under an error boundary, so a cached failure would be shown again with no
 * request.
 * @param queryClient - Query client.
 * @param queryKey - Summary query key.
 * @returns Effect cleanup.
 */
export function removeFailedSummary(
  queryClient: QueryClient,
  queryKey: QueryKey,
): () => void {
  return () => {
    const queryCache = queryClient.getQueryCache();
    const query = queryCache.find({ exact: true, queryKey });
    if (query?.state.status === "error") queryCache.remove(query);
  };
}
