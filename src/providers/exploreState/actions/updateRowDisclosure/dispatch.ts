import { ExploreActionKind } from "../../../exploreState";
import { UpdateRowDisclosureAction, UpdateRowDisclosurePayload } from "./types";

/**
 * Action creator for updating an entity's row disclosure state.
 * @param payload - Payload.
 * @returns Action with payload and action type.
 */
export function updateRowDisclosure(
  payload: UpdateRowDisclosurePayload,
): UpdateRowDisclosureAction {
  return {
    payload,
    type: ExploreActionKind.UpdateRowDisclosure,
  };
}
