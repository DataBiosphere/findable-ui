import { functionalUpdate } from "@tanstack/react-table";
import { ExploreState } from "../../../exploreState";
import { updateEntityPageState } from "../../utils";
import { UpdateRowDisclosurePayload } from "./types";

/**
 * Reducer function to handle the "update row disclosure" action.
 * Updates the row disclosure state of the payload's entity, the entity whose table changed, which can differ from
 * `tabValue` for a render during an entity switch.
 * @param state - Explore state.
 * @param payload - Payload.
 * @returns explore state.
 */
export function updateRowDisclosureAction(
  state: ExploreState,
  payload: UpdateRowDisclosurePayload,
): ExploreState {
  const { entityListType, updaterOrValue } = payload;
  const rowDisclosure = functionalUpdate(
    updaterOrValue,
    state.entityPageState[entityListType].rowDisclosure,
  );
  return {
    ...state,
    entityPageState: updateEntityPageState(
      entityListType,
      state.entityPageState,
      { rowDisclosure },
    ),
  };
}
