import type { ExpandedState } from "@tanstack/react-table";
import type { EntityConfig } from "../../../../config/entities";
import { initExpanded } from "../../initializer/utils";

/**
 * Returns an entity's expanded rows after a reset: none with the default state, otherwise its initial expanded rows.
 * @param entityConfig - Entity config.
 * @param defaultState - When true, resets to no expanded rows.
 * @returns expanded state.
 */
export function buildResetExpanded(
  entityConfig: EntityConfig,
  defaultState?: boolean,
): ExpandedState {
  if (defaultState) return {};
  return initExpanded(entityConfig);
}
