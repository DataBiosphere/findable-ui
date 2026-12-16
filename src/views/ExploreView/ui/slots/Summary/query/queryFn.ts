import type { QueryFunctionContext } from "@tanstack/react-query";
import { transformFilters } from "../../../../../../apis/azul/common/filterTransformer";
import { fetchApi } from "../../../../../../entity/common/client";
import { getKyRequestOptions } from "../../../../../../entity/common/utils";
import { DataExplorerError } from "../../../../../../types/error";
import type { QueryKey } from "./types";

/**
 * Returns the query function for the summary: requests the summary from the path, with the catalog and the filters,
 * all taken from the query key. ky leaves an undefined catalog out of the request. Errors are thrown as `DataExplorerError`, for the error
 * boundary.
 * @typeParam R - The app's summary response type; the response is not checked against it.
 * @param accessToken - Access token.
 * @returns Query function.
 */
export function queryFn<R>(
  accessToken: string | undefined,
): (context: QueryFunctionContext<QueryKey>) => Promise<R> {
  return async ({ queryKey, signal }) => {
    const [, apiPath, catalog, , filterState] = queryKey;
    try {
      return await fetchApi<R>(apiPath, {
        ...getKyRequestOptions(accessToken),
        searchParams: { catalog, filters: transformFilters(filterState) },
        signal,
      }).json();
    } catch (error) {
      throw new DataExplorerError(error);
    }
  };
}
