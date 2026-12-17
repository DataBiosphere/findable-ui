import { functionalUpdate } from "@tanstack/react-table";
import { ExploreState } from "../../../exploreState";
import { updateEntityPageState } from "../../utils";
import { UpdateExpandedPayload } from "./types";

/**
 * Reducer function to handle the "update expanded" action.
 * Updates the expanded rows in the state for the current entity.
 * @param state - Explore State.
 * @param payload - Payload.
 * @returns explore state.
 */
export function updateExpandedAction(
  state: ExploreState,
  payload: UpdateExpandedPayload,
): ExploreState {
  const { entityPageState, tabValue } = state;
  const expanded = functionalUpdate(
    payload.updaterOrValue,
    entityPageState[tabValue].expanded,
  );
  return {
    ...state,
    entityPageState: updateEntityPageState(tabValue, entityPageState, {
      expanded,
    }),
  };
}
