import { mergeFilters } from "../../../../../../common/filters/utils";
import { useToken } from "../../../../../../hooks/authentication/token/useToken";
import { useCatalog } from "../../../../../../hooks/useCatalog";
import { useExploreState } from "../../../../../../hooks/useExploreState";
import {
  getEntityCategoryGroupConfigKey,
  getEntityState,
} from "../../../../../../providers/exploreState/utils";
import { useEntities } from "../../../../hooks/UseEntities/hook";
import type { QueryKey, SummarySearchParams } from "./types";

/**
 * Returns the summary's query key: the catalog, whether the user is signed in, the given entity's filters and, when given,
 * the request's extra search params. A change to any of them requests the summary again; entities with the same filters share the
 * summary. The filters are the entity's own, read from explore state by its filter group key, not from explore state's
 * copy for the selected tab: on a tab switch, the copy still holds the previous entity's filters until explore state
 * selects the new entity. The key holds whether the
 * user is signed in, not the token: a token refresh for the same user doesn't request the summary again, and the token
 * stays out of the query cache. The summary query and `useGetSummaryQueryData` both build their key with it, so they
 * read the same query.
 * The filters are merged with the entity's request filters (`apiRequestParams.filters`, see `mergeFilters`), as the
 * list request's are, so the summary counts what the list shows, and the key holds the filters the summary sends.
 * The search params are left out of the key when they aren't given, so a summary without them keeps its key, and a
 * summary with them has its own.
 * @param entityListType - Entity list type whose filters the summary is for.
 * @param searchParams - Search params added to the summary request, if any.
 * @returns Query key.
 */
export const useQueryKey = (
  entityListType: string,
  searchParams?: SummarySearchParams,
): QueryKey => {
  const catalog = useCatalog();
  const { token } = useToken();
  const { exploreState } = useExploreState();
  const { filterState } = getEntityState(
    exploreState,
    getEntityCategoryGroupConfigKey(
      entityListType,
      exploreState.entityPageState,
    ),
  );
  const { apiRequestParams } = useEntities(entityListType);
  // The field is optional config: an entity without it has no request filters.
  const requestFilters = apiRequestParams?.filters ?? [];
  const queryKey: QueryKey = [
    "summary",
    catalog,
    Boolean(token),
    mergeFilters(filterState, requestFilters),
  ];
  if (searchParams) queryKey.push(searchParams);
  return queryKey;
};
