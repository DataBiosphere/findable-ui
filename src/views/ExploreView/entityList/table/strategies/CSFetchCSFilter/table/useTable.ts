import {
  getFacetedRowModel,
  getFilteredRowModel,
  getSortedRowModel,
  RowData,
  Table,
  TableOptions,
  useReactTable,
} from "@tanstack/react-table";
import { getFacetedUniqueValuesWithArrayValues } from "../../../../../../../components/Table/common/utils";
import { COLUMN_FILTERS_OPTIONS } from "../../../../../../../components/Table/featureOptions/columnFilters/constants";
import { getFacetedMinMaxValues } from "../../../../../../../components/Table/featureOptions/facetedColumn/getFacetedMinMaxValues";
import { PAGINATION_OPTIONS } from "../../../../../../../components/Table/featureOptions/pagination/constants";
import { TABLE_DOWNLOAD_OPTIONS } from "../../../../../../../components/Table/featureOptions/tableDownload/constants";
import { CORE_OPTIONS } from "../../../../../../../components/Table/options/core/constants";

/**
 * Builds the TanStack table of the client-side filter strategies. The table filters, facets and sorts its own rows,
 * and can sort by more than one column. Options passed in take precedence.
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
    enableMultiSort: true,
    getFacetedMinMaxValues: getFacetedMinMaxValues(),
    getFacetedRowModel: getFacetedRowModel(),
    getFacetedUniqueValues: getFacetedUniqueValuesWithArrayValues(),
    getFilteredRowModel: getFilteredRowModel(),
    getSortedRowModel: getSortedRowModel(),
    manualSorting: false,
    ...options,
  });
};
