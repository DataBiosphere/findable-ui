import { Tooltip } from "@mui/material";
import type { JSX } from "react";
import { FilterChip } from "../../../../contracts/cc/FilterChip/filterChip";
import { useTooltipTitle } from "./hooks/UseTooltipTitle/hook";
import type { FilterTagProps } from "./types";

const DEFAULT_SLOT_PROPS = {
  popper: {
    modifiers: [
      {
        name: "offset",
        options: {
          offset: [0, -6],
        },
      },
      {
        name: "preventOverflow",
        options: { padding: 8 },
      },
    ],
  },
};

/**
 * Filter tag, a `FilterChip` that removes its filter when clicked or deleted, with a tooltip of the full label when the
 * label is truncated. The tooltip describes the chip rather than naming it, so the chip keeps `FilterChip`'s accessible
 * name, "Remove filter: " and the label.
 * @param props - Component props.
 * @param props.label - Tag label.
 * @param props.onRemove - Function invoked to remove the filter.
 * @returns The filter tag.
 */
export const FilterTag = ({ label, onRemove }: FilterTagProps): JSX.Element => {
  const { ref, title } = useTooltipTitle(label);

  return (
    <Tooltip
      arrow
      describeChild
      disableInteractive
      slotProps={DEFAULT_SLOT_PROPS}
      title={title}
    >
      <FilterChip
        label={label}
        onClick={onRemove}
        onDelete={onRemove}
        ref={ref}
      />
    </Tooltip>
  );
};
