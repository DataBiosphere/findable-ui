import type { TableFeature } from "@tanstack/react-table";
import { COLUMN_VISIBILITY_PRESETS } from "../../features/ColumnVisibilityPresets/constants";
import { FIXED_COLUMN_FILTERS } from "../../features/FixedColumnFilters/constants";
import { ROW_DISCLOSURE } from "../../features/RowDisclosure/constants";
import { ROW_POSITION } from "../../features/RowPosition/constants";
import { ROW_PREVIEW } from "../../features/RowPreview/constants";
import { ROW_SELECTION_VALIDATION } from "../../features/RowSelectionValidation/constants";
import { TABLE_DOWNLOAD } from "../../features/TableDownload/constants";
import { VIRTUALIZATION } from "../../features/Virtualization/constants";

/**
 * findable-ui's custom table features.
 */
export const CORE_FEATURES: TableFeature[] = [
  COLUMN_VISIBILITY_PRESETS,
  FIXED_COLUMN_FILTERS,
  ROW_DISCLOSURE,
  ROW_POSITION,
  ROW_PREVIEW,
  ROW_SELECTION_VALIDATION,
  TABLE_DOWNLOAD,
  VIRTUALIZATION,
];
