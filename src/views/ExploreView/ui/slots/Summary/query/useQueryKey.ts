import { useToken } from "../../../../../../hooks/authentication/token/useToken";
import { useCatalog } from "../../../../../../hooks/useCatalog";
import { useExploreState } from "../../../../../../hooks/useExploreState";
import {
  getEntityCategoryGroupConfigKey,
  getEntityState,
} from "../../../../../../providers/exploreState/utils";
import type { QueryKey } from "./types";

/**
 * Returns the summary's query key: the summary endpoint's path, the catalog, whether the user is signed in, and the
 * given entity's filters. A change to any of them requests the summary again; entities with the same filters share the
 * summary. The filters are the entity's own, read from explore state by its filter group key, not from explore state's
 * copy for the selected tab: on a tab switch, the copy still holds the previous entity's filters until explore state
 * selects the new entity. The key holds whether the
 * user is signed in, not the token: a token refresh for the same user doesn't request the summary again, and the token
 * stays out of the query cache. The summary query and `useGetSummaryQueryData` both build their key with it, so they
 * read the same query.
 * @param apiPath - Path of the summary endpoint, e.g. `index/summary`.
 * @param entityListType - Entity list type whose filters the summary is for.
 * @returns Query key.
 */
export const useQueryKey = (
  apiPath: string,
  entityListType: string,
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
  return ["summary", apiPath, catalog, Boolean(token), filterState];
};
