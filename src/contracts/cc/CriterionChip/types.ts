import type { ChipProps } from "@mui/material";

/**
 * The MUI `Chip` props a criterion chip takes: `className`, `label`, `onClick`, `onDelete` and `ref`. A criterion is
 * named by its label and always removable, by clicking the chip or its close icon, so `label`, `onClick` and `onDelete`
 * are required. `CriterionChip` fixes its colour, size, variant and delete icon.
 */
export type CriterionChipProps = Pick<ChipProps, "className" | "ref"> &
  Required<Pick<ChipProps, "label" | "onClick" | "onDelete">>;
