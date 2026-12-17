import { ExploreActionKind } from "../../../exploreState";
import { UpdateExpandedAction, UpdateExpandedPayload } from "./types";

/**
 * Action creator for updating the current entity's expanded rows.
 * @param payload - Payload.
 * @returns Action with payload and action type.
 */
export function updateExpanded(
  payload: UpdateExpandedPayload,
): UpdateExpandedAction {
  return {
    payload,
    type: ExploreActionKind.UpdateExpanded,
  };
}
