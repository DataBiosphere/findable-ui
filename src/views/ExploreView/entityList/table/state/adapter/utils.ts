import type { ColumnDef, RowData } from "@tanstack/react-table";
import { createCell } from "../../../../../../components/Index/table/coreOptions/columns/cellFactory";
import { FILTER_FN } from "../../../../../../components/Table/columnDef/columnFilters/constants";
import { COLUMN_DEF } from "../../../../../../components/Table/common/columnDef";
import { sortingFn } from "../../../../../../components/Table/common/utils";
import { buildBaseColumnDef } from "../../../../../../components/TableCreator/common/utils";
import type { ColumnConfig } from "../../../../../../config/entities";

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
