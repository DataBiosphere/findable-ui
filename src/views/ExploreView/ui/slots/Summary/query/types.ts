import type { FilterState } from "../../../../../../hooks/useCategoryFilter";

/**
 * Query key of the summary: the catalog, whether the user is signed in, and the filters, merged with the entity's
 * request filters. The summary's path is not in the key: the summary and its readers are on the same page, and use one
 * path.
 */
export type QueryKey = ["summary", string | undefined, boolean, FilterState];
