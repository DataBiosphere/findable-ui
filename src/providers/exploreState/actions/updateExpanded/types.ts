import type { ExpandedState, Updater } from "@tanstack/react-table";
import type { EntityPath } from "../../../../config/entities";
import { ExploreActionKind } from "../../../exploreState";

/**
 * Update expanded action.
 */
export type UpdateExpandedAction = {
  payload: UpdateExpandedPayload;
  type: ExploreActionKind.UpdateExpanded;
};

/**
 * Update expanded payload: the entity whose table changed, and the change.
 */
export type UpdateExpandedPayload = {
  entityListType: EntityPath;
  updaterOrValue: Updater<ExpandedState>;
};
