import {
  RowData,
  Table,
  TableOptions,
  useReactTable,
} from "@tanstack/react-table";
import { COLUMN_FILTERS_OPTIONS } from "../../../../../../../components/Table/featureOptions/columnFilters/constants";
import { PAGINATION_OPTIONS } from "../../../../../../../components/Table/featureOptions/pagination/constants";
import { TABLE_DOWNLOAD_OPTIONS } from "../../../../../../../components/Table/featureOptions/tableDownload/constants";
import { CORE_OPTIONS } from "../../../../../../../components/Table/options/core/constants";

/**
 * Builds the TanStack table of the server-side filter strategy. The server filters, sorts and pages the rows, so the
 * table has no filtered or sorted row model, and sorts by one column at a time. Options passed in take precedence.
 * @typeParam T - Entity type.
 * @param options - TanStack table options.
 * @returns TanStack table instance.
 */
export const useTable = <T extends RowData>(
  options: Omit<TableOptions<T>, "getCoreRowModel">,
): Table<T> => {
  return useReactTable<T>({
    ...CORE_OPTIONS,
    ...COLUMN_FILTERS_OPTIONS,
    ...PAGINATION_OPTIONS,
    ...TABLE_DOWNLOAD_OPTIONS,
    enableMultiSort: false,
    manualFiltering: true,
    manualSorting: true,
    ...options,
  });
};
