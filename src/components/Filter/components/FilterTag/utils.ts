import { RangeCategoryView } from "../../../../common/categories/views/range/types";
import { SELECTED_VALUE_STATE } from "../../../../common/categories/views/select/types";
import { VIEW_KIND } from "../../../../common/categories/views/types";
import { CategoryTag, FixedCategoryTag } from "../../../../common/entities";
import { FILTER_CHIP_STATUS } from "../../../../contracts/cc/FilterChip/constants";
import type { FilterChipProps } from "../../../../contracts/cc/FilterChip/types";
import { OnFilterFn } from "../../../../hooks/useCategoryFilter";
import { RANGE_OPERATOR } from "../FilterRange/hooks/UseFilterRange/types";
import { getRangeOperator } from "../FilterRange/utils";
import type { FilterTagProps } from "./types";

/**
 * Returns set of filter tags with tag label (the selected range values) and corresponding Tag onRemove function.
 * @param categoryView - View model of range category.
 * @param onFilter - Function to execute on selection or removal of category value.
 * @returns Array of selected filter tags.
 */
export function buildRangeTag(
  categoryView: RangeCategoryView,
  onFilter: OnFilterFn,
): CategoryTag[] {
  const rangeOperator = getRangeOperator(categoryView);
  if (!rangeOperator) return [];
  return [
    {
      label: buildRangeTagLabel(categoryView, rangeOperator),
      onRemove: () =>
        onFilter(
          categoryView.key,
          undefined,
          false,
          undefined,
          VIEW_KIND.RANGE,
        ),
    },
  ];
}

/**
 * Returns the label for the range tag based on the selected values.
 * @param categoryView - View model of range category.
 * @param rangeOperator - The range operator.
 * @returns The label for the range tag.
 */
function buildRangeTagLabel(
  categoryView: RangeCategoryView,
  rangeOperator: RANGE_OPERATOR,
): string {
  const { selectedMax, selectedMin } = categoryView;
  switch (rangeOperator) {
    case RANGE_OPERATOR.BETWEEN:
      return `${selectedMin} - ${selectedMax}`;
    case RANGE_OPERATOR.GREATER_THAN:
      return `> ${selectedMin}`;
    case RANGE_OPERATOR.LESS_THAN:
      return `< ${selectedMax}`;
    default:
      return "";
  }
}

/**
 * Returns the filter chip props for a tag. A fixed tag is a fixed chip, with no remove action. Any other tag removes its
 * filter when the chip is clicked or deleted, and is not applied when a fixed filter replaces its value, otherwise
 * applied.
 * @param tag - Filter tag props.
 * @returns Filter chip props.
 */
export function getFilterChipProps(tag: FilterTagProps): FilterChipProps {
  if (isFixedCategoryTag(tag)) {
    return { label: tag.label, status: FILTER_CHIP_STATUS.FIXED };
  }
  return {
    label: tag.label,
    onClick: tag.onRemove,
    onDelete: tag.onRemove,
    status:
      tag.selectedState === SELECTED_VALUE_STATE.NOT_APPLIED
        ? FILTER_CHIP_STATUS.NOT_APPLIED
        : FILTER_CHIP_STATUS.APPLIED,
  };
}

/**
 * Returns the tag's tooltip title: a not applied tag's tooltip, which says why it isn't applied; otherwise the
 * truncated label's title, if any.
 * @param tag - Filter tag props.
 * @param truncatedTitle - The full label when the chip truncates it, otherwise null.
 * @returns The tooltip title.
 */
export function getTooltipTitle(
  tag: FilterTagProps,
  truncatedTitle: string | null,
): string | null {
  if (!isFixedCategoryTag(tag) && tag.tooltip) return tag.tooltip;
  return truncatedTitle;
}

/**
 * Returns true if the tag is a fixed tag, which has no remove action.
 * @param tag - Filter tag props.
 * @returns True if the tag is fixed.
 */
export function isFixedCategoryTag(
  tag: FilterTagProps,
): tag is FixedCategoryTag {
  return tag.selectedState === SELECTED_VALUE_STATE.FIXED;
}
