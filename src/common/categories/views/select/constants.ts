import type { SelectedValueState } from "./types";

/**
 * Class name of a filter menu item for each selected value state, so an app can style a fixed or not applied value.
 */
export const SELECTED_VALUE_CLASS_NAME: Record<SelectedValueState, string> = {
  FIXED: "selected-value-fixed",
  NOT_APPLIED: "selected-value-not-applied",
};
