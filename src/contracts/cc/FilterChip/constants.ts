/**
 * A filter chip's status. `APPLIED`: a filter the user chose, which filters the list. `NOT_APPLIED`: a filter the user
 * chose that a fixed filter on the same category replaces, drawn grey. `FIXED`: a filter the list is always limited
 * to, which the user can't remove.
 */
export const FILTER_CHIP_STATUS = {
  APPLIED: "APPLIED",
  FIXED: "FIXED",
  NOT_APPLIED: "NOT_APPLIED",
} as const;
