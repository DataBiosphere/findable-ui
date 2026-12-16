import type { FilterState } from "../../../../../../hooks/useCategoryFilter";

/**
 * Query key of the summary: the summary endpoint's path, the catalog, whether the user is signed in, and the filters.
 */
export type QueryKey = [
  "summary",
  string,
  string | undefined,
  boolean,
  FilterState,
];
