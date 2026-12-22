import type { ColumnFiltersState } from "@tanstack/react-table";
import type { SelectCategoryValueView } from "../../../entities";
import type { CategoryView } from "../types";
import { SELECTED_VALUE_CLASS_NAME } from "./constants";
import { isSelectCategoryView } from "./typeGuards";
import { SELECTED_VALUE_STATE } from "./types";

/**
 * Returns the class name of a filter menu item for the value's selected state, if it has one.
 * @param value - Select category value view.
 * @returns The class name, or undefined for a value with no selected state.
 */
export function getSelectedValueClassName(
  value: SelectCategoryValueView,
): string | undefined {
  if (!value.selectedState) return undefined;
  return SELECTED_VALUE_CLASS_NAME[value.selectedState];
}

/**
 * Returns true if the value comes from a fixed filter, so the user can't select or deselect it.
 * @param value - Select category value view.
 * @returns True if the value is fixed.
 */
export function isFixedValue(value: SelectCategoryValueView): boolean {
  return value.selectedState === SELECTED_VALUE_STATE.FIXED;
}

/**
 * Returns the category views with the values of each category that has a fixed filter marked: a fixed value is selected
 * and `FIXED`, and any other selected value is `NOT_APPLIED`, because the fixed filter replaces it. A fixed value that
 * isn't one of the category's values is left out. Other categories, and range views, are returned unchanged.
 * @param categoryViews - Category views, with values selected from the user's filters.
 * @param fixedColumnFilters - Fixed column filters, each with an array of values.
 * @returns The category views, with fixed and not applied values marked.
 */
export function markFixedFilterValues(
  categoryViews: CategoryView[],
  fixedColumnFilters: ColumnFiltersState,
): CategoryView[] {
  if (fixedColumnFilters.length === 0) return categoryViews;
  return categoryViews.map((categoryView) => {
    if (!isSelectCategoryView(categoryView)) return categoryView;
    const fixedFilter = fixedColumnFilters.find(
      ({ id }) => id === categoryView.key,
    );
    if (!fixedFilter) return categoryView;
    const fixedValues = fixedFilter.value as unknown[];
    return {
      ...categoryView,
      values: categoryView.values.map((value) => markValue(value, fixedValues)),
    };
  });
}

/**
 * Returns the value view marked against its category's fixed values: fixed, not applied, or unchanged. A value and a
 * fixed value match when their strings are equal, because the TanStack adapter keys each value by `String(label)`
 * while a table's filter values keep their type (e.g. `true`).
 * @param value - Select category value view.
 * @param fixedValues - The category's fixed values.
 * @returns The value view.
 */
function markValue(
  value: SelectCategoryValueView,
  fixedValues: unknown[],
): SelectCategoryValueView {
  if (
    fixedValues.some((fixedValue) => String(fixedValue) === String(value.key))
  ) {
    return {
      ...value,
      selected: true,
      selectedState: SELECTED_VALUE_STATE.FIXED,
    };
  }
  if (value.selected) {
    return { ...value, selectedState: SELECTED_VALUE_STATE.NOT_APPLIED };
  }
  return value;
}
