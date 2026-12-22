import type { ColumnFiltersState } from "@tanstack/react-table";
import type { SelectCategoryValueView } from "../../../entities";
import type { CategoryView } from "../types";
import { SELECTED_VALUE_CLASS_NAME } from "./constants";
import { isSelectCategoryView } from "./typeGuards";
import { SELECTED_VALUE_STATE } from "./types";

/**
 * Returns true if the user can select or deselect the value: false for a fixed value, which is always selected, and for
 * an excluded value, which the fixed filter keeps out.
 * @param value - Select category value view.
 * @returns True if the value can be toggled.
 */
export function canToggleValue(value: SelectCategoryValueView): boolean {
  return (
    value.selectedState !== SELECTED_VALUE_STATE.FIXED &&
    value.selectedState !== SELECTED_VALUE_STATE.EXCLUDED
  );
}

/**
 * Returns the labels joined as a list of alternatives, e.g. "A", "A or B", "A, B or C".
 * @param labels - Labels.
 * @returns The joined labels.
 */
function formatLabelList(labels: string[]): string {
  if (labels.length <= 1) return labels.join("");
  return `${labels.slice(0, -1).join(", ")} or ${labels[labels.length - 1]}`;
}

/**
 * Returns the count a filter menu item shows: zero for a value the fixed filter keeps out or replaces, because the list
 * never shows its results; otherwise the value's count.
 * @param value - Select category value view.
 * @returns The count to show.
 */
export function getDisplayCount(value: SelectCategoryValueView): number {
  return isKeptOut(value) ? 0 : value.count;
}

/**
 * Returns the tooltip of a not applied tag, which says why the fixed filter replaces the user's value.
 * @param value - A not applied value view, with its category's fixed value labels.
 * @returns The tooltip.
 */
export function getNotAppliedTagTooltip(
  value: SelectCategoryValueView,
): string {
  return `${value.label} isn't applied: this list only shows ${formatLabelList(value.fixedLabels ?? [])}.`;
}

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
 * Returns the tooltip of a filter menu item: for a value the fixed filter keeps out or replaces, why it can't be
 * applied; otherwise an empty string, which shows no tooltip.
 * @param value - Select category value view.
 * @returns The tooltip.
 */
export function getValueTooltip(value: SelectCategoryValueView): string {
  if (!isKeptOut(value)) return "";
  return `This list only shows ${formatLabelList(value.fixedLabels ?? [])}, so ${value.label} can't be applied.`;
}

/**
 * Returns true if the fixed filter keeps the value out (excluded) or replaces it (not applied).
 * @param value - Select category value view.
 * @returns True if the value is excluded or not applied.
 */
function isKeptOut(value: SelectCategoryValueView): boolean {
  return (
    value.selectedState === SELECTED_VALUE_STATE.EXCLUDED ||
    value.selectedState === SELECTED_VALUE_STATE.NOT_APPLIED
  );
}

/**
 * Returns the category views with the values of each category that has a fixed filter marked: a fixed value is selected
 * and `FIXED`; any other selected value is `NOT_APPLIED`, because the fixed filter replaces it; and any other value is
 * `EXCLUDED`, because the fixed filter keeps it out. A value that isn't fixed carries the fixed values' labels. A fixed
 * value that isn't one of the category's values is left out, and labelled by its string. Other categories, and range
 * views, are returned unchanged.
 * @param categoryViews - Category views, with values selected from the user's filters.
 * @param fixedColumnFilters - Fixed column filters, each with an array of values; none by default.
 * @returns The category views, with fixed, not applied and excluded values marked.
 */
export function markFixedFilterValues(
  categoryViews: CategoryView[],
  fixedColumnFilters: ColumnFiltersState = [],
): CategoryView[] {
  if (fixedColumnFilters.length === 0) return categoryViews;
  return categoryViews.map((categoryView) => {
    if (!isSelectCategoryView(categoryView)) return categoryView;
    const fixedFilter = fixedColumnFilters.find(
      ({ id }) => id === categoryView.key,
    );
    if (!fixedFilter) return categoryView;
    const fixedKeys = (fixedFilter.value as unknown[]).map(String);
    const fixedLabels = fixedKeys.map(
      (fixedKey) =>
        categoryView.values.find(({ key }) => String(key) === fixedKey)
          ?.label ?? fixedKey,
    );
    return {
      ...categoryView,
      values: categoryView.values.map((value) =>
        markValue(value, fixedKeys, fixedLabels),
      ),
    };
  });
}

/**
 * Returns the value view marked against its category's fixed values: fixed, not applied or excluded. A value and a
 * fixed value match when their strings are equal, because the TanStack adapter keys each value by `String(label)`
 * while a table's filter values keep their type (e.g. `true`).
 * @param value - Select category value view.
 * @param fixedKeys - The category's fixed values, as strings.
 * @param fixedLabels - The labels of the category's fixed values.
 * @returns The value view.
 */
function markValue(
  value: SelectCategoryValueView,
  fixedKeys: string[],
  fixedLabels: string[],
): SelectCategoryValueView {
  if (fixedKeys.includes(String(value.key))) {
    return {
      ...value,
      selected: true,
      selectedState: SELECTED_VALUE_STATE.FIXED,
    };
  }
  return {
    ...value,
    fixedLabels,
    selectedState: value.selected
      ? SELECTED_VALUE_STATE.NOT_APPLIED
      : SELECTED_VALUE_STATE.EXCLUDED,
  };
}
