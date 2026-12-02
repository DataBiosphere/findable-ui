import type { ChipProps } from "@mui/material";

/**
 * The MUI `Chip` props a filter chip takes: `className`, `label`, `onClick`, `onDelete` and `ref`. A filter chip names
 * its filter and removes it when clicked or deleted, so `label`, `onClick` and `onDelete` are required. `FilterChip`
 * fixes its colour, size, variant and delete icon.
 */
export type FilterChipProps = Pick<ChipProps, "className" | "ref"> &
  Required<Pick<ChipProps, "label" | "onClick" | "onDelete">>;
