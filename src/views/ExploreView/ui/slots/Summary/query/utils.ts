import { hashKey, type QueryClient } from "@tanstack/react-query";
import type { PlaceholderData, QueryKey } from "./types";

/**
 * Returns the summary's placeholder data function: while the summary for the given key loads, it returns the previous
 * summary only if that summary was for the same catalog, signed-in state and search params, so only the filters
 * differ. After a sign-in, a sign-out, a catalog change or a change of search params, it returns nothing, so a summary
 * isn't shown for the wrong user or request. TanStack also applies placeholder data to a disabled query, so a query
 * disabled at a sign-out returns nothing; a query disabled while only the filters change keeps the previous summary.
 * @param queryKey - Summary query key.
 * @returns Placeholder data function.
 */
export function getPlaceholderData(queryKey: QueryKey): PlaceholderData {
  const sourceHash = getSourceHash(queryKey);
  return (previousData, previousQuery) =>
    previousQuery && getSourceHash(previousQuery.queryKey) === sourceHash
      ? previousData
      : undefined;
}

/**
 * Returns a hash of the parts of the summary query key other than the filters: the catalog, the signed-in state and the
 * search params.
 * @param queryKey - Summary query key.
 * @returns Hash.
 */
function getSourceHash(queryKey: QueryKey): string {
  const [, catalog, signedIn, , searchParams] = queryKey;
  return hashKey([catalog, signedIn, searchParams]);
}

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
