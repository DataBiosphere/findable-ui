import type { FilterState } from "../../../../../../hooks/useCategoryFilter";

/**
 * Placeholder data function of the summary queries, generic over the summary type, as TanStack's `keepPreviousData` is.
 */
export type PlaceholderData = <T>(
  previousData: T | undefined,
  previousQuery: { queryKey: QueryKey } | undefined,
) => T | undefined;

/**
 * Query key of the summary: the catalog, whether the user is signed in, the filters, merged with the entity's request
 * filters, and the request's extra search params. The search params are left out when there are none, so a summary
 * without them keeps a four-item key. The summary's path is not in the key: the summary and its readers are on the same
 * page, and use one path.
 */
export type QueryKey = [
  "summary",
  string | undefined,
  boolean,
  FilterState,
  SummarySearchParams?,
];

/**
 * Search params added to the summary request, e.g. `{ registered_access: 1 }`. They can't name `catalog` or `filters`,
 * which the summary query sets from its key.
 */
export type SummarySearchParams = Record<string, boolean | number | string> & {
  catalog?: never;
  filters?: never;
};

/**
 * Options of the summary query.
 */
export interface UseQueryOptions {
  enabled?: boolean;
  searchParams?: SummarySearchParams;
}
