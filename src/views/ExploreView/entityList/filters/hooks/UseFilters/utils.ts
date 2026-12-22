import type { ColumnFiltersState } from "@tanstack/react-table";
import { markFixedFilterValues } from "../../../../../../common/categories/views/select/utils";
import type { CategoryView } from "../../../../../../common/categories/views/types";
import type { CategoryFilter } from "../../../../../../components/Filter/components/Filters/filters";
import type { CategoryGroup } from "../../../../../../config/entities";
import type { EntityListFilters } from "../../types";

/**
 * Builds the category views into category views grouped by the given category group configuration.
 * @param categoryViews - View models of categories to display.
 * @param categoryGroups - Category groups.
 * @returns category filters.
 */
function buildCategoryFilters(
  categoryViews: CategoryView[],
  categoryGroups?: CategoryGroup[],
): CategoryFilter[] {
  if (!categoryGroups) {
    return [{ categoryViews }];
  }
  return categoryGroups.reduce((accGroups, { categoryConfigs, label }) => {
    // Grab the category views for the configured grouped categories.
    const views = categoryConfigs.reduce((accViews, { key: categoryKey }) => {
      const categoryView = categoryViews.find(({ key }) => key === categoryKey);
      if (categoryView) {
        accViews.push(categoryView);
      }
      return accViews;
    }, [] as CategoryView[]);
    if (views.length > 0) {
      accGroups.push({ categoryViews: views, label });
    }
    return accGroups;
  }, [] as CategoryFilter[]);
}

/**
 * Returns the entity list's filters: the category views with the fixed column filters' values marked, and the marked
 * views grouped by the category groups.
 * @param categoryViews - Category views.
 * @param categoryGroups - Category groups.
 * @param fixedColumnFilters - The table's fixed column filters, if it has any.
 * @returns The entity list's filters.
 */
export function buildEntityListFilters(
  categoryViews: CategoryView[],
  categoryGroups: CategoryGroup[] | undefined,
  fixedColumnFilters?: ColumnFiltersState,
): EntityListFilters {
  const markedViews = markFixedFilterValues(categoryViews, fixedColumnFilters);
  return {
    categoryFilters: buildCategoryFilters(markedViews, categoryGroups),
    categoryViews: markedViews,
  };
}
