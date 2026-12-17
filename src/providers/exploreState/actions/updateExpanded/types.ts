import { ExpandedState, Updater } from "@tanstack/react-table";
import { ExploreActionKind } from "../../../exploreState";

export type UpdateExpandedAction = {
  payload: UpdateExpandedPayload;
  type: ExploreActionKind.UpdateExpanded;
};

export type UpdateExpandedPayload = {
  updaterOrValue: Updater<ExpandedState>;
};
