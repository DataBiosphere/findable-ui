import {
  type DefaultError,
  keepPreviousData,
  useQueryClient,
  type UseQueryResult,
  useQuery as useReactQuery,
} from "@tanstack/react-query";
import { useEffect } from "react";
import { useToken } from "../../../../../../hooks/authentication/token/useToken";
import { QUERY_OPTIONS } from "./constants";
import { queryFn } from "./queryFn";
import type { QueryKey } from "./types";
import { useQueryKey } from "./useQueryKey";
import { removeFailedSummary } from "./utils";

/**
 * Fetches the summary for the given entity's filters, the catalog and the signed-in state, using the app's query client
 * from its QueryClientProvider. The query sets the settings in ./constants, so the app's client defaults never apply.
 *
 * Why the query works this way:
 * - The response depends only on what the request sends: the path, the catalog, the token and the filters. The entity
 * doesn't change it, so the key (see `useQueryKey`) holds the catalog, the signed-in state and the filters, and
 * entities with the same filters share one summary. Between tabs, only the filters matter. The path is not in the key:
 * the summary and its readers are on the same page, and use one path.
 * - `Summary` stays mounted on a tab switch, and its key changes only when the filters do, so a tab switch to an entity
 * with the same filters makes no request. A summary stays cached after the key moves on, and a cached summary is never
 * requested again, so a switch back to an entity makes no request either. The counts change only when the catalog, the
 * signed-in state or the filters do.
 * - The filters are the entity's own, read by `entityListType`, because explore state's copy for the selected tab still
 * holds the previous entity's filters for a render after a tab switch.
 * - While the next summary loads, e.g. after a filter change or a tab switch, the previous one is returned, so the
 * summary bar keeps showing the previous counts rather than going blank.
 * - An error is thrown to the error boundary once its request has settled (`throwOnError`). The failed summary is
 * removed when `Summary` unmounts: TanStack doesn't request a cached failure again under an error boundary, so the
 * error would otherwise show again with no request.
 * @typeParam R - The app's summary response type; the response is not checked against it.
 * @param apiPath - Path of the summary endpoint, e.g. `index/summary`.
 * @param entityListType - Entity list type whose filters the summary is for.
 * @returns Query result.
 */
export const useQuery = <R>(
  apiPath: string,
  entityListType: string,
): UseQueryResult<R, DefaultError> => {
  const queryClient = useQueryClient();
  const { token } = useToken();
  const queryKey = useQueryKey(entityListType);

  useEffect(
    () => removeFailedSummary(queryClient, queryKey),
    [queryClient, queryKey],
  );

  return useReactQuery<R, DefaultError, R, QueryKey>({
    ...QUERY_OPTIONS,
    placeholderData: keepPreviousData,
    queryFn: queryFn<R>(apiPath, token),
    queryKey,
  });
};
