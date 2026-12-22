import { Column, RowData, Table } from "@tanstack/react-table";
import { isRangeCategoryConfig } from "../../../../../../common/categories/config/range/typeGuards";
import {
  countFilterValues,
  getRangeCategoryKeys,
} from "../../../../../../common/categories/config/range/utils";
import {
  CategoryConfig,
  SelectCategoryConfig,
} from "../../../../../../common/categories/config/types";
import { RangeCategoryView } from "../../../../../../common/categories/views/range/types";
import {
  getRangeMax,
  getRangeMin,
} from "../../../../../../common/categories/views/range/utils";
import { markFixedFilterValues } from "../../../../../../common/categories/views/select/utils";
import { CategoryView } from "../../../../../../common/categories/views/types";
import {
  SelectCategoryValueView,
  SelectCategoryView,
} from "../../../../../../common/entities";
import {
  FILTER_SORT,
  type FilterSortCompare,
  type FilterSortConfig,
} from "../../../../../../common/filters/sort/config/types";
import { sortCategoryValueViews } from "../../../../../../common/filters/sort/models/utils";
import { CategoryGroup } from "../../../../../../config/entities";
import { getSelectCategoryValue } from "../../../../../../hooks/useCategoryFilter";
import { getColumnHeader } from "../../../../../Table/common/utils";
import { getFixedColumnFilters } from "../../../../../Table/features/FixedColumnFilters/utils";
import { CategoryFilter } from "../../../Filters/filters";
import { SurfaceProps } from "../../../surfaces/types";
import { ColumnFiltersTableMeta } from "./types";

/**
 * Adapter for TanStack table to category configs.
 * @param table - Table.
 * @returns Category configs.
 */
function buildCategoryConfigs<T extends RowData>(
  table: Table<T>,
): CategoryConfig[] {
  return table
    .getAllColumns()
    .filter((column) => column.getCanFilter())
    .map(mapCategoryConfig);
}

/**
 * Adapter for TanStack table to category filters.
 * @param table - Table.
 * @param filterSort - Filter sort.
 * @param categoryGroups - Category groups.
 * @returns Category filters.
 */
function buildCategoryFilters<T extends RowData>(
  table: Table<T>,
  filterSort: FILTER_SORT,
  categoryGroups: CategoryGroup[],
): SurfaceProps["categoryFilters"] {
  return categoryGroups.reduce<SurfaceProps["categoryFilters"]>(
    (acc, categoryGroup) => {
      const categoryFilter = mapCategoryFilter(
        table,
        filterSort,
        categoryGroup,
      );
      if (categoryFilter) acc.push(categoryFilter);
      return acc;
    },
    [],
  );
}

/**
 * Adapter for TanStack table column filters to category filters.
 * @param table - Table.
 * @param filterSort - Filter sort.
 * @returns Category filters.
 */
export function buildColumnFilters<T extends RowData>(
  table: Table<T>,
  filterSort = FILTER_SORT.ALPHA,
): SurfaceProps["categoryFilters"] {
  const { options } = table;
  const { meta = {} } = options;
  const { categoryGroups } = meta as ColumnFiltersTableMeta<T>;

  if (!categoryGroups) {
    // Build single category group with all (filterable) columns.
    const categoryConfigs: CategoryConfig[] = buildCategoryConfigs(table);
    // Build category filters from single category group.
    return buildCategoryFilters(table, filterSort, [
      { categoryConfigs, label: "" },
    ]);
  }

  // Build category filters from category groups.
  return buildCategoryFilters(table, filterSort, categoryGroups);
}

/**
 * Adapter for TanStack table column filters to selected count.
 * A range filter counts once; a select filter counts each selected value.
 * @param table - Table.
 * @returns Selected count.
 */
export function getColumnFiltersCount<T extends RowData>(
  table: Table<T>,
): number {
  const { options } = table;
  const { meta = {} } = options;
  const { categoryGroups } = meta as ColumnFiltersTableMeta<T>;
  const rangeKeys = getRangeCategoryKeys(categoryGroups);

  return table
    .getState()
    .columnFilters.reduce(
      (acc, { id, value }) =>
        acc + countFilterValues(rangeKeys, id, value as unknown[]),
      0,
    );
}

/**
 * Returns the table meta's filter sort as a filter sort config; a bare filter sort is read as the config's sort.
 * @param table - Table.
 * @returns Filter sort config.
 */
export function getFilterSortConfig<T extends RowData>(
  table: Table<T>,
): FilterSortConfig {
  const { options } = table;
  const { meta = {} } = options;
  const { filterSort } = meta as ColumnFiltersTableMeta<T>;

  if (typeof filterSort === "string") return { sortBy: filterSort };

  return filterSort ?? {};
}

/**
 * Adapter for TanStack column to category config.
 * @param column - Column.
 * @returns Category config.
 */
function mapCategoryConfig<T extends RowData>(
  column: Column<T>,
): CategoryConfig {
  return {
    key: column.id,
    label: getColumnHeader(column),
  };
}

/**
 * Adapter for TanStack table to category filter.
 * Values are sorted with the table meta's filter sort comparator, when one is set. Values of a column with a fixed filter
 * (the `fixedColumnFilters` table option) are marked fixed or not applied.
 * @param table - Table.
 * @param filterSort - Filter sort.
 * @param categoryGroup - Category group.
 * @returns Category filter.
 */
function mapCategoryFilter<T extends RowData>(
  table: Table<T>,
  filterSort: FILTER_SORT,
  categoryGroup: CategoryGroup,
): CategoryFilter | undefined {
  const { categoryConfigs, label } = categoryGroup;
  const { compare } = getFilterSortConfig(table);
  const fixedColumnFilters = getFixedColumnFilters(table);

  const categoryViews = categoryConfigs.reduce<CategoryView[]>(
    (acc, categoryConfig) => {
      const column = table.getColumn(categoryConfig.key);
      if (!column) return acc;
      if (!column.getCanFilter()) return acc;

      let categoryView: CategoryView;

      if (isRangeCategoryConfig(categoryConfig)) {
        // Build range category view.
        categoryView = mapColumnToRangeCategoryView(column, categoryConfig);
      } else {
        // Build select category view.
        categoryView = mapColumnToSelectCategoryView(
          column,
          filterSort,
          categoryConfig as SelectCategoryConfig,
          compare,
        );
      }

      return [...acc, categoryView];
    },
    [],
  );

  if (categoryViews.length === 0) return;

  return {
    categoryViews: markFixedFilterValues(categoryViews, fixedColumnFilters),
    label,
  };
}

/**
 * Adapter for TanStack column to range category view.
 * @param column - Column.
 * @param categoryConfig - Category config.
 * @returns Range category view.
 */
function mapColumnToRangeCategoryView<T extends RowData>(
  column: Column<T>,
  categoryConfig?: CategoryConfig,
): RangeCategoryView {
  const minMax = column.getFacetedMinMaxValues();
  const isDisabled = !minMax;

  // Selected values for the column.
  const filterValue = (column.getFilterValue() || [null, null]) as [
    number | null,
    number | null,
  ];

  return {
    annotation: undefined,
    isDisabled,
    key: column.id,
    label: getColumnHeader(column),
    max: getRangeMax(minMax),
    min: getRangeMin(minMax),
    selectedMax: filterValue[1],
    selectedMin: filterValue[0],
    ...categoryConfig,
  };
}

/**
 * Adapter for TanStack column to select category view.
 * Values are mapped before they are sorted, so the sort compares the labels that are displayed.
 * @param column - Column.
 * @param filterSort - Filter sort.
 * @param categoryConfig - Category config.
 * @param compare - Optional comparator, used in place of the built-in comparator for the filter sort.
 * @returns Select category view.
 */
function mapColumnToSelectCategoryView<T extends RowData>(
  column: Column<T>,
  filterSort: FILTER_SORT,
  categoryConfig?: SelectCategoryConfig,
  compare?: FilterSortCompare,
): SelectCategoryView {
  const facetedUniqueValues = column.getFacetedUniqueValues();

  // Selected values for the column.
  const filterValue = (column.getFilterValue() || []) as unknown[];

  // Update faceted unique values with selected filters that are not in the faceted unique values.
  for (const value of filterValue) {
    if (facetedUniqueValues.has(value)) continue;
    facetedUniqueValues.set(value, 0);
  }

  const isDisabled = facetedUniqueValues.size === 0;
  const values = mapColumnToSelectCategoryValueView(column).map(
    categoryConfig?.mapSelectCategoryValue || getSelectCategoryValue,
  );

  sortCategoryValueViews(values, filterSort, compare);

  return {
    annotation: undefined,
    chart: undefined,
    isDisabled,
    key: column.id,
    label: getColumnHeader(column),
    values,
    ...categoryConfig,
  };
}

/**
 * Adapter for TanStack column to select category value view.
 * @param column - Column.
 * @returns Select category value view.
 */
function mapColumnToSelectCategoryValueView<T extends RowData>(
  column: Column<T>,
): SelectCategoryValueView[] {
  // Get the faceted unique values.
  const facetedUniqueValues = column.getFacetedUniqueValues();

  // Selected values for the column.
  const filterValue = (column.getFilterValue() || []) as unknown[];

  // Build the select category values.
  const categoryValueViews: SelectCategoryValueView[] = [];

  for (const [label, count] of [...facetedUniqueValues]) {
    categoryValueViews.push({
      count,
      key: String(label),
      label: String(label),
      selected: filterValue.includes(label),
    });
  }

  return categoryValueViews;
}
