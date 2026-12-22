export const LIST_ITEM_HEIGHT = 40;
export const LIST_MARGIN = 8; // list margin (top or bottom).
export const MAX_DISPLAYABLE_LIST_ITEMS = 8;
export const MAX_LIST_HEIGHT_PX =
  (MAX_DISPLAYABLE_LIST_ITEMS + 0.5) * LIST_ITEM_HEIGHT + LIST_MARGIN; // 8px list top margin.

// Width of a filter value's or tag's tooltip content. With the tooltip's 12px side padding, the tooltip is 232px wide,
// the width of the 264px sidebar inside its 16px gutters.
export const FILTER_TOOLTIP_MAX_WIDTH = 208;
export const FILTER_TOOLTIP_SLOT_PROPS = {
  tooltip: { sx: { maxWidth: FILTER_TOOLTIP_MAX_WIDTH } },
};
