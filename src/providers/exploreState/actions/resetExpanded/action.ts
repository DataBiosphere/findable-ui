import type { SiteConfig } from "../../../../config/entities";
import { ExploreState } from "../../../exploreState";
import { updateEntityPageState } from "../../utils";
import { ResetExpandedPayload } from "./types";
import { buildResetExpanded } from "./utils";

/**
 * Reducer function to handle the "reset expanded" action.
 * Resets every entity's expanded rows, as TanStack's `resetExpanded` does for one table: to none with `defaultState`,
 * otherwise to each entity's initial expanded rows, from the entity's config.
 * @param state - Explore State.
 * @param payload - Payload.
 * @param config - Site config.
 * @returns explore state.
 */
export function resetExpandedAction(
  state: ExploreState,
  payload: ResetExpandedPayload,
  config: SiteConfig,
): ExploreState {
  const entityPageState = config.entities.reduce(
    (acc, entity) =>
      updateEntityPageState(entity.route, acc, {
        expanded: buildResetExpanded(entity, payload.defaultState),
      }),
    state.entityPageState,
  );
  return { ...state, entityPageState };
}
