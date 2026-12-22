import type { ColumnFiltersState } from "@tanstack/react-table";

/**
 * Fixed column filters API added to the TanStack table instance.
 */
export interface FixedColumnFiltersInstance {
  // Undefined on a table that doesn't register the `FIXED_COLUMN_FILTERS` feature, such as the data dictionary's.
  getFixedColumnFilters?: () => ColumnFiltersState;
}

/**
 * Fixed column filters options added to the TanStack table options.
 */
export interface FixedColumnFiltersOptions {
  /**
   * Filters the table's list is always limited to, each with an array of values, e.g.
   * `[{ id: "accessible", value: ["true"] }]`, with each value the facet's term (Azul's terms are strings). A read-only option, not table state, so nothing the user does changes it,
   * and it's never written to the URL or the column filters. The filter panel shows a fixed value as selected, with no
   * way to remove it, and the user's other values on the same column as not applied.
   * The option marks the filter panel only; it doesn't filter the rows. With server-side filtering (`manualFiltering`),
   * the entity also declares the same filters in `apiRequestParams.filters`, which findable-ui adds to the list and
   * summary requests. Client-side filtering doesn't yet limit the rows to the fixed values.
   */
  fixedColumnFilters?: ColumnFiltersState;
}
