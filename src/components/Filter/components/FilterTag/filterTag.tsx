import { Tooltip } from "@mui/material";
import type { JSX } from "react";
import { FilterChip } from "../../../../contracts/cc/FilterChip/filterChip";
import { FILTER_TOOLTIP_SLOT_PROPS } from "../../common/constants";
import { useTooltipTitle } from "./hooks/UseTooltipTitle/hook";
import type { FilterTagProps } from "./types";
import { getFilterChipProps, getTooltipTitle } from "./utils";

const DEFAULT_SLOT_PROPS = {
  ...FILTER_TOOLTIP_SLOT_PROPS,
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
 * name, "Remove filter: " and the label. A not applied tag is drawn grey, with a tooltip that says why it isn't
 * applied, and a fixed tag is a fixed chip with no remove action.
 * @param props - Component props: a removable tag, with its label, remove function and optional not applied mark, or a
 * fixed tag, with its label.
 * @returns The filter tag.
 */
export const FilterTag = (props: FilterTagProps): JSX.Element => {
  const { ref, title } = useTooltipTitle(props.label);

  return (
    <Tooltip
      arrow
      describeChild
      disableInteractive
      slotProps={DEFAULT_SLOT_PROPS}
      title={getTooltipTitle(props, title)}
    >
      <FilterChip {...getFilterChipProps(props)} ref={ref} />
    </Tooltip>
  );
};
