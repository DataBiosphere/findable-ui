import { CoreOptions, getCoreRowModel, RowData } from "@tanstack/react-table";
import { COLUMN_VISIBILITY_PRESETS } from "../../features/ColumnVisibilityPresets/constants";
import { ROW_POSITION } from "../../features/RowPosition/constants";
import { ROW_PREVIEW } from "../../features/RowPreview/constants";
import { ROW_SELECTION_VALIDATION } from "../../features/RowSelectionValidation/constants";
import { TABLE_DOWNLOAD } from "../../features/TableDownload/constants";

/**
 * Core options of an entity list table: findable-ui's custom table features, and the core row model.
 */
export const CORE_OPTIONS: Pick<
  CoreOptions<RowData>,
  "_features" | "getCoreRowModel"
> = {
  _features: [
    COLUMN_VISIBILITY_PRESETS,
    ROW_POSITION,
    ROW_PREVIEW,
    ROW_SELECTION_VALIDATION,
    TABLE_DOWNLOAD,
  ],
  getCoreRowModel: getCoreRowModel(),
};
