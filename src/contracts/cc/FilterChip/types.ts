import type { ChipProps } from "@mui/material";
import type { FILTER_CHIP_STATUS } from "./constants";

/**
 * A filter chip's status.
 */
export type FilterChipStatus =
  (typeof FILTER_CHIP_STATUS)[keyof typeof FILTER_CHIP_STATUS];

/**
 * Props of a fixed filter chip: `className`, `label`, `ref` and `status`. It has no remove action, so it takes no
 * `onClick` or `onDelete`.
 */
export type FixedFilterChipProps = Pick<ChipProps, "className" | "ref"> &
  Required<Pick<ChipProps, "label">> & {
    onClick?: never;
    onDelete?: never;
    status: typeof FILTER_CHIP_STATUS.FIXED;
  };

/**
 * Props of a removable filter chip: `className`, `label`, `onClick`, `onDelete`, `ref` and an optional `status`,
 * applied by default. It names its filter and removes it when clicked or deleted, so `label`, `onClick` and `onDelete`
 * are required.
 */
export type RemovableFilterChipProps = Pick<ChipProps, "className" | "ref"> &
  Required<Pick<ChipProps, "label" | "onClick" | "onDelete">> & {
    status?:
      typeof FILTER_CHIP_STATUS.APPLIED | typeof FILTER_CHIP_STATUS.NOT_APPLIED;
  };

/**
 * The MUI `Chip` props a filter chip takes. `FilterChip` fixes its colour, size, variant and delete icon.
 */
export type FilterChipProps = FixedFilterChipProps | RemovableFilterChipProps;
