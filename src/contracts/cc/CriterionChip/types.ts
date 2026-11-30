import type { ChipProps } from "@mui/material";

/**
 * The MUI `Chip` props a criterion chip takes: `className`, `label`, `onClick`, `onDelete` and `ref`. A criterion is
 * always removable, so `onDelete` is required. `CriterionChip` fixes its colour, size, variant and delete icon.
 */
export type CriterionChipProps = Pick<
  ChipProps,
  "className" | "label" | "onClick" | "ref"
> &
  Required<Pick<ChipProps, "onDelete">>;

/**
 * Props for the criterion chip's styled MUI `Chip`. `isClickable` gives the chip a pointer cursor when it has an
 * `onClick`; its close icon always has one.
 */
export interface StyledChipProps {
  isClickable: boolean;
}
