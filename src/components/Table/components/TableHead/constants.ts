import type { SortDirection } from "@mui/material";

/**
 * Hidden text read by screen readers on the primary sorted column's sort label, so the sort is announced when the
 * label receives focus. VoiceOver reads `aria-sort` on the head cell only when navigating the table's cells.
 */
export const SORT_DIRECTION_LABEL: Record<
  Exclude<SortDirection, false>,
  string
> = {
  asc: "sorted ascending",
  desc: "sorted descending",
};
