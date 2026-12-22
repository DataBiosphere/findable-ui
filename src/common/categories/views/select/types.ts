import { VIEW_KIND } from "../types";

/**
 * Model of select category view kind.
 */
export interface SelectViewKind {
  viewKind?: VIEW_KIND.SELECT;
}

/**
 * The state of a value of a category with a fixed filter (the `fixedColumnFilters` table option). `EXCLUDED`: the user
 * didn't select the value, and the fixed filter keeps it out, so the user can't select it. `FIXED`: the value comes from
 * the fixed filter, and the user can't remove it. `NOT_APPLIED`: the user selected the value, but the fixed filter
 * replaces it, so the user can only deselect it.
 */
export const SELECTED_VALUE_STATE = {
  EXCLUDED: "EXCLUDED",
  FIXED: "FIXED",
  NOT_APPLIED: "NOT_APPLIED",
} as const;

/**
 * Selected value state.
 */
export type SelectedValueState =
  (typeof SELECTED_VALUE_STATE)[keyof typeof SELECTED_VALUE_STATE];
