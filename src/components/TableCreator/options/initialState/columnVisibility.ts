import { RowData, TableOptions, VisibilityState } from "@tanstack/react-table";
import { COLUMN_IDENTIFIER } from "../../../Table/common/columnIdentifier";
import { getInitialPresetVisibility } from "../../../Table/features/ColumnVisibilityPresets/utils";

/**
 * Returns initial column visibility state: the row position and row selection columns, then the first column
 * visibility preset when presets are set, or otherwise `initialState.columnVisibility`.
 * @deprecated Column visibility presets will no longer set a table's initial column visibility. Keep the presets in a
 * local constant in the app, and pass the chosen preset's `columnVisibility` as the table's
 * `initialState.columnVisibility`.
 * @param tableOptions - Table options.
 * @returns column visibility state.
 */
export function getInitialColumnVisibilityState<T extends RowData>(
  tableOptions?:
    | Partial<TableOptions<T>>
    | Partial<Omit<TableOptions<T>, "data" | "columns" | "getCoreRowModel">>,
): VisibilityState {
  const { initialState } = tableOptions || {};
  const enableRowPosition = Boolean(tableOptions?.enableRowPosition);
  const enableRowSelection = Boolean(tableOptions?.enableRowSelection);
  return {
    [COLUMN_IDENTIFIER.ROW_POSITION]: enableRowPosition,
    [COLUMN_IDENTIFIER.ROW_SELECTION]: enableRowSelection,
    ...(getInitialPresetVisibility(tableOptions?.columnVisibilityPresets) ??
      initialState?.columnVisibility),
  };
}
