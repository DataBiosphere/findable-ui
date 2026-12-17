import { ExploreActionKind } from "../../../exploreState";

export type ResetExpandedAction = {
  payload: ResetExpandedPayload;
  type: ExploreActionKind.ResetExpanded;
};

export type ResetExpandedPayload = {
  defaultState?: boolean;
};
