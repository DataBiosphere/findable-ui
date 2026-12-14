/**
 * Names of the filter functions findable-ui's tables refer to by name: in a column definition's `filterFn`, a table's
 * `filterFns` registry or its `globalFilterFn`.
 */
export const FILTER_FN = {
  ARR_INCLUDES_SOME: "arrIncludesSome",
  FUZZY: "fuzzy",
  IN_NUMBER_RANGE: "inNumberRange",
} as const;
