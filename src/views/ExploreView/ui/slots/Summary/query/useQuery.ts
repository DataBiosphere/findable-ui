import {
  type DefaultError,
  keepPreviousData,
  type UseQueryResult,
  useQuery as useReactQuery,
} from "@tanstack/react-query";
import { useToken } from "../../../../../../hooks/authentication/token/useToken";
import { QUERY_OPTIONS } from "./constants";
import { queryFn } from "./queryFn";
import type { QueryKey } from "./types";
import { useQueryKey } from "./useQueryKey";

/**
 * Fetches the summary for the current catalog, filters and signed-in state, using the app's query client from its
 * QueryClientProvider. The query sets the settings in ./constants, so the app's client defaults never apply. While the
 * next summary loads, the previous one is returned. An error is thrown to the error boundary once its request has
 * settled (`throwOnError`).
 * @typeParam R - The app's summary response type; the response is not checked against it.
 * @param apiPath - Path of the summary endpoint, e.g. `index/summary`.
 * @returns Query result.
 */
export const useQuery = <R>(
  apiPath: string,
): UseQueryResult<R, DefaultError> => {
  const { token } = useToken();
  const queryKey = useQueryKey(apiPath);

  return useReactQuery<R, DefaultError, R, QueryKey>({
    ...QUERY_OPTIONS,
    placeholderData: keepPreviousData,
    queryFn: queryFn<R>(token),
    queryKey,
  });
};
