import { ExploreActionKind } from "../../../exploreState";
import { ResetExpandedAction, ResetExpandedPayload } from "./types";

/**
 * Action creator for resetting every entity's expanded rows.
 * @param payload - Payload.
 * @returns Action with payload and action type.
 */
export function resetExpanded(
  payload: ResetExpandedPayload,
): ResetExpandedAction {
  return {
    payload,
    type: ExploreActionKind.ResetExpanded,
  };
}
