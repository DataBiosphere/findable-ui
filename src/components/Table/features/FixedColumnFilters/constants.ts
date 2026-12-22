import type {
  ColumnFiltersState,
  RowData,
  Table,
  TableFeature,
} from "@tanstack/react-table";
import { getFixedColumnFilters } from "./utils";

/**
 * Fixed column filters: filters the table's list is always limited to, from the `fixedColumnFilters` table option. The
 * feature keeps no state of its own. findable-ui's components call `getFixedColumnFilters` in ./utils directly, so they
 * work on a table without this feature registered.
 */
export const FIXED_COLUMN_FILTERS: TableFeature = {
  createTable: <T extends RowData>(table: Table<T>): void => {
    table.getFixedColumnFilters = (): ColumnFiltersState => {
      return getFixedColumnFilters(table);
    };
  },
};
