import { functionalUpdate } from "@tanstack/react-table";
import { ExploreState } from "../../../exploreState";
import { updateEntityPageState } from "../../utils";
import { UpdateExpandedPayload } from "./types";

/**
 * Reducer function to handle the "update expanded" action.
 * Updates the expanded rows of the payload's entity, the entity whose table changed, which can differ from `tabValue`
 * for a render during an entity switch.
 * @param state - Explore state.
 * @param payload - Payload.
 * @returns explore state.
 */
export function updateExpandedAction(
  state: ExploreState,
  payload: UpdateExpandedPayload,
): ExploreState {
  const { entityListType, updaterOrValue } = payload;
  const expanded = functionalUpdate(
    updaterOrValue,
    state.entityPageState[entityListType].expanded,
  );
  return {
    ...state,
    entityPageState: updateEntityPageState(
      entityListType,
      state.entityPageState,
      { expanded },
    ),
  };
}
