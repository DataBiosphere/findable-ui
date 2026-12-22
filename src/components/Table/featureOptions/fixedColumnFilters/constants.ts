import type { FixedColumnFiltersOptions } from "../../features/FixedColumnFilters/types";

/**
 * Fixed column filters options of an entity list table: no fixed filters unless the entity sets them. Set to undefined,
 * not left out, because the explore view keeps one table across entities and TanStack merges each render's options
 * into the previous ones, so an entity without fixed filters would keep the previous entity's.
 */
export const FIXED_COLUMN_FILTERS_OPTIONS: Pick<
  FixedColumnFiltersOptions,
  "fixedColumnFilters"
> = {
  fixedColumnFilters: undefined,
};
