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

/**
 * Returns the user's filters with each request filter's values added to the user's values on the same category key,
 * for restoring the terms a response leaves out: a term the request filters on stays in the filter panel, with a count
 * of zero, even when no result has it.
 * @param filterState - The user's filters.
 * @param requestFilters - The entity's request filters (`apiRequestParams.filters`).
 * @returns The user's filters, with the request filters' values added.
 */
export function unionFilters(
  filterState: Filters,
  requestFilters: Filters,
): Filters {
  if (requestFilters.length === 0) return filterState;
  const filters = filterState.map((filter) => {
    const requestFilter = requestFilters.find(
      ({ categoryKey }) => categoryKey === filter.categoryKey,
    );
    if (!requestFilter) return filter;
    return {
      ...filter,
      value: [...new Set([...filter.value, ...requestFilter.value])],
    };
  });
  const filterKeys = new Set(filterState.map(({ categoryKey }) => categoryKey));
  return [
    ...filters,
    ...requestFilters.filter(({ categoryKey }) => !filterKeys.has(categoryKey)),
  ];
}
