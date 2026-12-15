import {
  type DefaultError,
  type PlaceholderDataFunction,
} from "@tanstack/react-query";
import type { AzulEntitiesResponse } from "../../../../../../../apis/azul/common/entities";
import type { Filters } from "../../../../../../../common/entities";
import type { QueryKey } from "./types";

/**
 * Returns placeholder data that keeps the previous query's data while the next one loads, only for the same entity
 * list type.
 * @param entityListType - Entity list type.
 * @returns Placeholder data function.
 */
export function keepPreviousEntityData(
  entityListType: string,
): PlaceholderDataFunction<
  AzulEntitiesResponse,
  DefaultError,
  AzulEntitiesResponse,
  QueryKey
> {
  return (previousData, previousQuery) => {
    if (previousQuery?.queryKey[1] !== entityListType) return undefined;
    return previousData;
  };
}

/**
 * Merges the entity's request filters into the user's filters, for the list request: the user's filters on other
 * category keys, then the request filters, which replace the user's values on their category keys.
 * @param filterState - The user's filters.
 * @param requestFilters - The entity's request filters (`apiRequestParams.filters`).
 * @returns Filters for the list request.
 */
export function mergeFilters(
  filterState: Filters,
  requestFilters: Filters,
): Filters {
  const requestKeys = new Set(
    requestFilters.map(({ categoryKey }) => categoryKey),
  );
  return [
    ...filterState.filter(({ categoryKey }) => !requestKeys.has(categoryKey)),
    ...requestFilters,
  ];
}
