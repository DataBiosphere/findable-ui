import type { Filters } from "../entities";

/**
 * Merges the entity's request filters into the user's filters, for the list and summary requests: the user's filters on
 * other category keys, then the request filters, which replace the user's values on their category keys.
 * @param filterState - The user's filters.
 * @param requestFilters - The entity's request filters (`apiRequestParams.filters`).
 * @returns Filters for the list and summary requests.
 */
export function mergeFilters(
  filterState: Filters,
  requestFilters: Filters,
): Filters {
  if (requestFilters.length === 0) return filterState;
  const requestKeys = new Set(
    requestFilters.map(({ categoryKey }) => categoryKey),
  );
  return [
    ...filterState.filter(({ categoryKey }) => !requestKeys.has(categoryKey)),
    ...requestFilters,
  ];
}
