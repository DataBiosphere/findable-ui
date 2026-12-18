import type { Updater } from "@tanstack/react-table";
import type { RowDisclosureState } from "../../../../components/Table/features/RowDisclosure/types";
import type { EntityPath } from "../../../../config/entities";
import { ExploreActionKind } from "../../../exploreState";

/**
 * Update row disclosure action.
 */
export type UpdateRowDisclosureAction = {
  payload: UpdateRowDisclosurePayload;
  type: ExploreActionKind.UpdateRowDisclosure;
};

/**
 * Update row disclosure payload: the entity whose table changed, and the change.
 */
export type UpdateRowDisclosurePayload = {
  entityListType: EntityPath;
  updaterOrValue: Updater<RowDisclosureState>;
};
