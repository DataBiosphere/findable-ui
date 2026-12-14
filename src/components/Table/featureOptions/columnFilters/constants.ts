import { ColumnFiltersOptions, RowData } from "@tanstack/react-table";
import { FILTER_FN } from "../../columnDef/columnFilters/constants";
import { arrIncludesSome } from "../../columnDef/columnFilters/filterFn";

/**
 * Column filter options of an entity list table: column filtering is on, and `arrIncludesSome` is findable-ui's own,
 * which also matches a column with a single value. A table that filters on the client adds the filtered row model.
 */
export const COLUMN_FILTERS_OPTIONS: Pick<
  ColumnFiltersOptions<RowData>,
  "enableColumnFilters" | "enableFilters" | "filterFns"
> = {
  enableColumnFilters: true,
  enableFilters: true,
  filterFns: { [FILTER_FN.ARR_INCLUDES_SOME]: arrIncludesSome },
};
