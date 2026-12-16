import { useToken } from "../../../../../../hooks/authentication/token/useToken";
import { useCatalog } from "../../../../../../hooks/useCatalog";
import { useExploreState } from "../../../../../../hooks/useExploreState";
import type { QueryKey } from "./types";

/**
 * Returns the summary's query key: the summary endpoint's path, the catalog, whether the user is signed in, and the
 * filters. A change to any of them requests the summary again. The key holds whether the user is signed in, not the token: a token refresh for the
 * same user doesn't request the summary again, and the token stays out of the query cache. The summary query and
 * `useGetSummaryQueryData` both build their key with it, so they read the same query.
 * @param apiPath - Path of the summary endpoint, e.g. `index/summary`.
 * @returns Query key.
 */
export const useQueryKey = (apiPath: string): QueryKey => {
  const catalog = useCatalog();
  const { token } = useToken();
  const { exploreState } = useExploreState();
  return [
    "summary",
    apiPath,
    catalog,
    Boolean(token),
    exploreState.filterState,
  ];
};
