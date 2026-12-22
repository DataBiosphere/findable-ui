import { VIEW_KIND } from "../types";

/**
 * Model of select category view kind.
 */
export interface SelectViewKind {
  viewKind?: VIEW_KIND.SELECT;
}

/**
 * Why a selected value doesn't reflect only the user's selection, on a category with a fixed filter (an entity's
 * `apiRequestParams.filters`). `FIXED`: the value comes from the fixed filter, and the user can't remove it.
 * `NOT_APPLIED`: the user selected the value, but the fixed filter replaces it in the request.
 */
export const SELECTED_VALUE_STATE = {
  FIXED: "FIXED",
  NOT_APPLIED: "NOT_APPLIED",
} as const;

/**
 * Selected value state.
 */
export type SelectedValueState =
  (typeof SELECTED_VALUE_STATE)[keyof typeof SELECTED_VALUE_STATE];
