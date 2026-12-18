import type { ColumnVisibilityPresetsOptions } from "../../features/ColumnVisibilityPresets/types";

/**
 * Column visibility presets options of an entity list table: no presets unless the entity sets them.
 */
export const COLUMN_VISIBILITY_PRESETS_OPTIONS: Pick<
  ColumnVisibilityPresetsOptions,
  "columnVisibilityPresets"
> = {
  columnVisibilityPresets: undefined,
};
