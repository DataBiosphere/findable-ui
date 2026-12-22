import { RowData } from "@tanstack/react-table";
import type { ColumnVisibilityResetOptions } from "../components/TableFeatures/ColumnVisibility/types";
import type {
  ColumnVisibilityPresetsInstance,
  ColumnVisibilityPresetsOptions,
} from "./ColumnVisibilityPresets/types";
import type {
  FixedColumnFiltersInstance,
  FixedColumnFiltersOptions,
} from "./FixedColumnFilters/types";
import type {
  RowDisclosureInstance,
  RowDisclosureOptions,
  RowDisclosureRow,
  RowDisclosureTableState,
} from "./RowDisclosure/types";
import { RowPositionOptions, RowPositionRow } from "./RowPosition/types";
import {
  RowPreviewInstance,
  RowPreviewOptions,
  RowPreviewRow,
  RowPreviewTableState,
} from "./RowPreview/entities";
import {
  RowSelectionValidationOptions,
  RowSelectionValidationRow,
} from "./RowSelectionValidation/types";
import {
  TableDownloadColumn,
  TableDownloadInstance,
  TableDownloadOptions,
} from "./TableDownload/types";
import type {
  VirtualizationInstance,
  VirtualizationOptions,
} from "./Virtualization/types";

export type CustomFeatureColumn = TableDownloadColumn;

/**
 * Custom feature APIs added to the TanStack table instance.
 */
export interface CustomFeatureInstance<T extends RowData>
  extends
    ColumnVisibilityPresetsInstance,
    FixedColumnFiltersInstance,
    RowDisclosureInstance,
    TableDownloadInstance,
    RowPreviewInstance<T>,
    VirtualizationInstance {}

export type CustomFeatureInitialTableState = Partial<
  RowDisclosureTableState & RowPreviewTableState
>;

/**
 * Custom feature options added to the TanStack table options.
 */
export interface CustomFeatureOptions<T extends RowData>
  extends
    ColumnVisibilityPresetsOptions,
    ColumnVisibilityResetOptions,
    FixedColumnFiltersOptions,
    TableDownloadOptions<T>,
    RowDisclosureOptions<T>,
    RowPositionOptions,
    RowPreviewOptions,
    RowSelectionValidationOptions<T>,
    VirtualizationOptions {}

/**
 * Custom feature APIs added to the TanStack row.
 */
export interface CustomFeatureRow
  extends
    RowDisclosureRow,
    RowPositionRow,
    RowPreviewRow,
    RowSelectionValidationRow {}

export type CustomFeatureTableState = RowDisclosureTableState &
  RowPreviewTableState;
