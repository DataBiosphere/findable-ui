import {
  type DefaultError,
  keepPreviousData,
  skipToken,
  useQuery,
} from "@tanstack/react-query";
import { QUERY_OPTIONS } from "../../query/constants";
import type { QueryKey } from "../../query/types";
import { useQueryKey } from "../../query/useQueryKey";

/**
 * Returns the cached summary that `Summary` fetched from the given path for the given entity's filters, the catalog and
 * the signed-in state, and re-renders when it arrives or changes. Reads the cache only: its `queryFn` is `skipToken`,
 * so it never requests the summary. While the next summary loads, e.g. after a filter change, returns the previous
 * summary, as the summary bar keeps showing the previous counts. Returns undefined until a summary for the key is
 * cached, e.g. on a page that doesn't place `Summary`. Needs the app's QueryClientProvider. For components other than
 * the summary bar, such as an app's table cell.
 * @typeParam R - The app's summary response type; the cached response is not checked against it.
 * @param apiPath - Path of the summary endpoint, as passed to `Summary`, e.g. `index/summary`.
 * @param entityListType - Entity list type, as passed to `Summary`.
 * @returns The cached summary response, or undefined.
 */
export const useGetSummaryQueryData = <R>(
  apiPath: string,
  entityListType: string,
): R | undefined => {
  const queryKey = useQueryKey(apiPath, entityListType);
  const { data } = useQuery<R, DefaultError, R, QueryKey>({
    ...QUERY_OPTIONS,
    placeholderData: keepPreviousData,
    queryFn: skipToken,
    queryKey,
  });
  return data;
};
