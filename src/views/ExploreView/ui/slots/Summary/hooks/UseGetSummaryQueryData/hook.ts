import { type DefaultError, skipToken, useQuery } from "@tanstack/react-query";
import { QUERY_OPTIONS } from "../../query/constants";
import type { QueryKey, SummarySearchParams } from "../../query/types";
import { useQueryKey } from "../../query/useQueryKey";
import { getPlaceholderData } from "../../query/utils";

/**
 * Returns the cached summary that `Summary`, or the summary query `useQuery`, fetched for the given entity's filters,
 * the catalog, the signed-in state and the given search params, and re-renders when it arrives or changes. Without search
 * params, it returns the summary requested without them. Reads the cache only: its `queryFn` is `skipToken`,
 * so it never requests the summary. While the next summary loads after a filter change, returns the previous summary,
 * as the summary bar keeps showing the previous counts; after a sign-in, a sign-out, a catalog change or a change of
 * search params, e.g. from the summary without them to the summary with `{ registered_access: 1 }`, returns undefined
 * until the next summary is cached (see `getPlaceholderData`). Otherwise returns undefined until a summary for the key
 * is cached, e.g. on a page that doesn't place `Summary`. Needs the app's QueryClientProvider. For components other than
 * the summary bar, such as an app's table cell.
 * @typeParam R - The app's summary response type; the cached response is not checked against it.
 * @param entityListType - Entity list type, as passed to `Summary`.
 * @param searchParams - Search params the summary was requested with, as passed to `useQuery`, if any.
 * @returns The cached summary response, or undefined.
 */
export const useGetSummaryQueryData = <R>(
  entityListType: string,
  searchParams?: SummarySearchParams,
): R | undefined => {
  const queryKey = useQueryKey(entityListType, searchParams);
  const { data } = useQuery<R, DefaultError, R, QueryKey>({
    ...QUERY_OPTIONS,
    placeholderData: getPlaceholderData(queryKey),
    queryFn: skipToken,
    queryKey,
  });
  return data;
};
