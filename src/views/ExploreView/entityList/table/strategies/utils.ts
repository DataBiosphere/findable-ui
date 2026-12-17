import type {
  ColumnDef,
  InitialTableState,
  RowData,
  TableOptions,
} from "@tanstack/react-table";
import { createCell } from "../../../../../components/Index/table/coreOptions/columns/cellFactory";
import { FILTER_FN } from "../../../../../components/Table/columnDef/columnFilters/constants";
import { COLUMN_DEF } from "../../../../../components/Table/common/columnDef";
import { sortingFn } from "../../../../../components/Table/common/utils";
import { buildBaseColumnDef } from "../../../../../components/TableCreator/common/utils";
import { getInitialColumnVisibilityState } from "../../../../../components/TableCreator/options/initialState/columnVisibility";
import type { ColumnConfig } from "../../../../../config/entities";
import type { ListItems } from "../../../../../providers/exploreState";

/**
 * Builds the entity list table's column definitions: the row position and row selection columns, then a column for
 * each configured column, with its cell and findable-ui's sorting function.
 *
 * A column's filter function defaults to findable-ui's `arrIncludesSome`, which matches an array of filter values
 * against an array value or a single value. For range filtering, set TanStack's `inNumberRange` on the column config.
 * @param columnsConfig - Configured columns of the entity list.
 * @returns Column definitions.
 */
export function buildColumnDefs<T extends RowData>(
  columnsConfig: ColumnConfig<T>[],
): ColumnDef<T>[] {
  return [
    COLUMN_DEF.ROW_POSITION as ColumnDef<T>,
    COLUMN_DEF.ROW_SELECTION as ColumnDef<T>,
    ...columnsConfig.map(
      ({ filterFn = FILTER_FN.ARR_INCLUDES_SOME, ...columnConfig }) => ({
        ...buildBaseColumnDef<T>(columnConfig),
        cell: createCell(columnConfig),
        filterFn,
        sortingFn,
      }),
    ),
  ];
}

/**
 * Returns the rows for the entity list table: the explore state's rows once its tab is the page's entity list, and no
 * rows before then, while the explore state still holds the previous entity's rows.
 * @param entityListType - Entity list type of the explore page.
 * @param listItems - Rows in the explore state.
 * @param tabValue - Entity list type of the explore state's tab.
 * @returns The table's rows.
 */
export function getData<T extends RowData>(
  entityListType: string,
  listItems: ListItems,
  tabValue: string,
): T[] {
  if (entityListType !== tabValue) return [];
  return (listItems || []) as T[];
}

/**
 * Returns the entity list table's initial state: the entity's configured initial state, with the row position and row
 * selection columns shown only when enabled, unless the initial column visibility says otherwise.
 * @param tableOptions - The entity's configured table options.
 * @returns Initial table state.
 */
export function getInitialState<T extends RowData>(
  tableOptions?: Omit<TableOptions<T>, "columns" | "data" | "getCoreRowModel">,
): InitialTableState {
  return {
    ...tableOptions?.initialState,
    columnVisibility: getInitialColumnVisibilityState(tableOptions),
  };
}
