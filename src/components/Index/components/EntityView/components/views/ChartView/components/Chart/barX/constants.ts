export const BAR_GAP = 8;

/**
 * Status of a bar, the domain of the plot's color scale: a value that isn't selected, a selected value, or a selected
 * value that a fixed filter replaces.
 */
export const BAR_STATUS = {
  NOT_APPLIED: "NOT_APPLIED",
  SELECTED: "SELECTED",
  UNSELECTED: "UNSELECTED",
} as const;

export const BAR_HEIGHT = 24;

export const DATA_FIELD = {
  COUNT: "count",
  LABEL: "label",
} as const;

export const MARGIN_LEFT = 136;

export const TEXT_PADDING = 8;

export const TICKS = 6;
