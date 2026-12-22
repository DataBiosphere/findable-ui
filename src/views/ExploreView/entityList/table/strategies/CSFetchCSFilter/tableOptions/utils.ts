import {
  getCoreRowModel,
  getFacetedRowModel,
  getFilteredRowModel,
  getSortedRowModel,
  RowData,
  TableOptions,
} from "@tanstack/react-table";
import { getFacetedUniqueValuesWithArrayValues } from "../../../../../../../components/Table/common/utils";
import { CORE_FEATURES } from "../../../../../../../components/Table/coreOptions/features/constants";
import { COLUMN_FILTERS_OPTIONS } from "../../../../../../../components/Table/featureOptions/columnFilters/constants";
import { COLUMN_VISIBILITY_PRESETS_OPTIONS } from "../../../../../../../components/Table/featureOptions/columnVisibilityPresets/constants";
import { EXPANDED_OPTIONS } from "../../../../../../../components/Table/featureOptions/expanded/constants";
import { getFacetedMinMaxValues } from "../../../../../../../components/Table/featureOptions/facetedColumn/getFacetedMinMaxValues";
import { FIXED_COLUMN_FILTERS_OPTIONS } from "../../../../../../../components/Table/featureOptions/fixedColumnFilters/constants";
import { GROUPING_OPTIONS } from "../../../../../../../components/Table/featureOptions/grouping/constants";
import { PAGINATION_OPTIONS } from "../../../../../../../components/Table/featureOptions/pagination/constants";
import { ROW_DISCLOSURE_OPTIONS } from "../../../../../../../components/Table/featureOptions/rowDisclosure/constants";
import { ROW_POSITION_OPTIONS } from "../../../../../../../components/Table/featureOptions/rowPosition/constants";
import { ROW_PREVIEW_OPTIONS } from "../../../../../../../components/Table/featureOptions/rowPreview/constants";
import { ROW_SELECTION_OPTIONS } from "../../../../../../../components/Table/featureOptions/rowSelection/constants";
import { SORTING_OPTIONS } from "../../../../../../../components/Table/featureOptions/sorting/constants";
import { TABLE_DOWNLOAD_OPTIONS } from "../../../../../../../components/Table/featureOptions/tableDownload/constants";
import { VIRTUALIZATION_OPTIONS } from "../../../../../../../components/Table/featureOptions/virtualization/constants";
import { VISIBILITY_OPTIONS } from "../../../../../../../components/Table/featureOptions/visibility/constants";
import { OPTIONS_INITIAL_STATE } from "../../../../../../../components/Table/features/OptionsInitialState/constants";
import type { StrategyTableOptions } from "../../../types";

/**
 * Returns the table options of the client-side filter strategies. The table filters, facets and sorts its own rows,
 * and can sort by more than one column. The options passed in, such as the entity's configured table options, take
 * precedence over the strategy's options.
 * @typeParam T - Entity type.
 * @param options - TanStack table options.
 * @param options.columns - Columns.
 * @param options.data - Rows.
 * @param options.getRowId - Row identifier.
 * @param options.pageCount - Page count.
 * @param options.state - Table state.
 * @returns TanStack table options.
 */
export function getTableOptions<T extends RowData>({
  columns,
  data,
  getRowId,
  pageCount,
  state,
  ...options
}: Omit<TableOptions<T>, "getCoreRowModel">): StrategyTableOptions<T> {
  return {
    _features: [...CORE_FEATURES, OPTIONS_INITIAL_STATE],
    columns,
    data,
    getCoreRowModel: getCoreRowModel(),
    getRowId,
    initialState: undefined,
    meta: undefined,
    ...COLUMN_FILTERS_OPTIONS,
    ...COLUMN_VISIBILITY_PRESETS_OPTIONS,
    ...EXPANDED_OPTIONS,
    ...FIXED_COLUMN_FILTERS_OPTIONS,
    ...GROUPING_OPTIONS,
    ...PAGINATION_OPTIONS,
    ...ROW_DISCLOSURE_OPTIONS,
    ...ROW_POSITION_OPTIONS,
    ...ROW_PREVIEW_OPTIONS,
    ...ROW_SELECTION_OPTIONS,
    ...SORTING_OPTIONS,
    ...TABLE_DOWNLOAD_OPTIONS,
    ...VIRTUALIZATION_OPTIONS,
    ...VISIBILITY_OPTIONS,
    enableMultiSort: true,
    getFacetedMinMaxValues: getFacetedMinMaxValues(),
    getFacetedRowModel: getFacetedRowModel(),
    getFacetedUniqueValues: getFacetedUniqueValuesWithArrayValues(),
    getFilteredRowModel: getFilteredRowModel(),
    getSortedRowModel: getSortedRowModel(),
    manualFiltering: false,
    manualSorting: false,
    ...options,
    pageCount,
    state,
  };
}
