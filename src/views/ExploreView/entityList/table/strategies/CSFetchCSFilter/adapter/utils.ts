import type {
  Column,
  ColumnFiltersState,
  Row,
  RowData,
} from "@tanstack/react-table";
import type { SelectedFilter } from "../../../../../../../common/entities";
import { buildCategoryViews } from "../../../../../../../components/Table/common/utils";
import type { ListItems } from "../../../../../../../providers/exploreState";
import { DEFAULT_PAGINATION_STATE } from "../../../../../../../providers/exploreState/initializer/constants";
import type { ProcessExploreResponsePayload } from "../../../../../../../providers/exploreState/payloads/entities";

/**
 * Builds the explore response of a table that filters on the client: its rows, its count of rows that aren't group
 * rows as one page, and the filter categories, with their counts, from its columns.
 * @param allColumns - The table's columns.
 * @param columnFilters - The table's column filters.
 * @param listItems - The explore state's rows.
 * @param rows - The table's row model rows.
 * @returns Process explore response payload.
 */
export function buildExploreResponse<T extends RowData>(
  allColumns: Column<T>[],
  columnFilters: ColumnFiltersState,
  listItems: ListItems,
  rows: Row<T>[],
): ProcessExploreResponsePayload {
  const rowCount = rows.filter(({ getIsGrouped }) => !getIsGrouped()).length;
  return {
    listItems,
    loading: false,
    paginationResponse: {
      ...DEFAULT_PAGINATION_STATE,
      pageSize: rowCount,
      rows: rowCount,
    },
    selectCategories: buildCategoryViews(allColumns, columnFilters),
  };
}

/**
 * Returns the explore state's filters as the table's column filters.
 * @param filterState - The explore state's filters.
 * @returns Column filters.
 */
export function getColumnFilters(
  filterState: SelectedFilter[],
): ColumnFiltersState {
  return filterState.map(({ categoryKey, value }) => ({
    id: categoryKey,
    value,
  }));
}
