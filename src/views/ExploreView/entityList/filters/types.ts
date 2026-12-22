import type { CategoryView } from "../../../../common/categories/views/types";
import type { CategoryFilter } from "../../../../components/Filter/components/Filters/filters";

/**
 * The entity list's filters: the category views, with any fixed filter's values marked, and the same views grouped by
 * the category groups.
 */
export interface EntityListFilters {
  categoryFilters: CategoryFilter[];
  categoryViews: CategoryView[];
}
