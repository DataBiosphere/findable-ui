import type {
  ColumnFiltersState,
  RowData,
  Table,
  TableFeature,
} from "@tanstack/react-table";

/**
 * Fixed column filters: filters the table's list is always limited to, from the `fixedColumnFilters` table option. The
 * feature keeps no state of its own. A table that doesn't register the feature has no `getFixedColumnFilters`, so
 * findable-ui's components call `table.getFixedColumnFilters?.()`.
 */
export const FIXED_COLUMN_FILTERS: TableFeature = {
  createTable: <T extends RowData>(table: Table<T>): void => {
    table.getFixedColumnFilters = (): ColumnFiltersState => {
      return table.options.fixedColumnFilters ?? [];
    };
  },
};
