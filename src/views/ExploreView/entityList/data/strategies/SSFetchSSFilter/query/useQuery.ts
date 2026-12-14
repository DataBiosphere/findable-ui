import {
  type DefaultError,
  skipToken,
  type UseQueryResult,
  useQuery as useReactQuery,
} from "@tanstack/react-query";
import type { AzulEntitiesResponse } from "../../../../../../../apis/azul/common/entities";
import { useToken } from "../../../../../../../hooks/authentication/token/useToken";
import { useCatalog } from "../../../../../../../hooks/useCatalog";
import { useConfig } from "../../../../../../../hooks/useConfig";
import { useExploreState } from "../../../../../../../hooks/useExploreState";
import { useEntities } from "../../../../../hooks/UseEntities/hook";
import { QUERY_OPTIONS } from "./constants";
import { queryFn } from "./queryFn";
import type { QueryKey } from "./types";
import { keepPreviousEntityData } from "./utils";

/**
 * Fetches the entity list from the server, with server-side filtering, using the app's query client from its
 * QueryClientProvider. The query sets the settings in ./constants, so the app's client defaults never apply. Data is
 * only ever returned for the query it belongs to: a response for an earlier query never replaces the current one, and
 * its request is cancelled. An error is thrown to the error boundary once its request has settled (`throwOnError`); a
 * query that failed is requested again when it is next used. An entity list with no API
 * path, e.g. a client-side fetched one still selected while the page changes, isn't requested. The entity's
 * `apiRequestParams` are added to the request (see ./queryFn).
 * @param entityListType - Entity list type.
 * @returns Query result.
 */
export const useQuery = (
  entityListType: string,
): UseQueryResult<AzulEntitiesResponse, DefaultError> => {
  const catalog = useCatalog();
  const { config } = useConfig();
  const { apiPath, apiRequestParams } = useEntities(entityListType);
  const { token } = useToken();
  const { exploreState } = useExploreState();
  const { entityPageState, filterState, paginationState } = exploreState;
  const { sorting } = entityPageState[entityListType];

  return useReactQuery<
    AzulEntitiesResponse,
    DefaultError,
    AzulEntitiesResponse,
    QueryKey
  >({
    ...QUERY_OPTIONS,
    // Keeps the previous response while the next one loads, for the same entity list type; the adapter then sends
    // it into explore state with `loading: true`, which clears the rows and shows the loading look.
    placeholderData: keepPreviousEntityData(entityListType),
    queryFn: apiPath ? queryFn(apiPath, token, apiRequestParams) : skipToken,
    // The key holds the entity list type for the path, and whether the user is signed in for the token: a token
    // refresh for the same user doesn't fetch again, and the token stays out of the query cache. The page size is
    // the site's default list param until it comes from table state.
    queryKey: [
      "entities",
      entityListType,
      catalog,
      Boolean(token),
      {
        filterState,
        size: config.dataSource.defaultListParams?.size,
        sorting,
        url: paginationState.index?.url ?? null,
      },
    ],
  });
};
