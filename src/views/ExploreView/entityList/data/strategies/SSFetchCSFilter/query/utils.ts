import type { EntityMapper } from "../../../../../../../config/entities";

/**
 * Returns the query's `select`: maps the fetched entities to list items with the entity mapper, or passes them through
 * when there is none. Duplicated by the CSFetchCSFilter strategy's `mapEntities` on purpose: strategies don't share
 * code.
 * @param entityMapper - Entity mapper, if any.
 * @returns Select function.
 */
export function selectEntities<T, I>(
  entityMapper?: EntityMapper<T, I>,
): (entities: unknown[]) => unknown[] {
  return (entities) =>
    entityMapper ? (entities as I[]).map(entityMapper) : entities;
}
