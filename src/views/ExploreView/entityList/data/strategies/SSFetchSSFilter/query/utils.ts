import {
  type DefaultError,
  type PlaceholderDataFunction,
} from "@tanstack/react-query";
import type { AzulEntitiesResponse } from "../../../../../../../apis/azul/common/entities";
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
