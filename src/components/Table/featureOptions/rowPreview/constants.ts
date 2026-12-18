import type { RowPreviewOptions } from "../../features/RowPreview/entities";

/**
 * Row preview options of an entity list table: row preview is off unless the entity enables it.
 */
export const ROW_PREVIEW_OPTIONS: Pick<RowPreviewOptions, "enableRowPreview"> =
  {
    enableRowPreview: false,
  };
