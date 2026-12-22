import { REGISTERED_ACCESS_FIRST_BOUND } from "./constants";
import type { RegisteredAccessCountRange } from "./entities";
import { ParamValue } from "./filterTransformer";

/**
 * Return the value to be used when building up query string filter value.
 * @param value - Filter value.
 * @returns filter parameter value.
 */
export function getFilterParameterValue(value: unknown): ParamValue {
  if (value === "Unspecified") {
    return null;
  }
  if (value === "true") {
    return true;
  }
  if (value === "false") {
    return false;
  }
  if (typeof value === "string" || typeof value === "boolean") return value;
  if (value === null || value === undefined) return null;
  return String(value);
}

/**
 * Returns the range of the exact count behind a count that Azul reports in registered access. Azul rounds each count up
 * to the upper bound of its bucket, so a reported count of 5000 means at least 1000 and fewer than 5000. The bounds are
 * 50, 100, 500, 1000, 5000, 10000 and so on (5×10ⁿ, then 10ⁿ⁺¹), and the first bucket starts at 0. Azul defines them in
 * `registered_access_count_buckets`
 * (https://github.com/DataBiosphere/azul/blob/develop/src/azul/plugins/__init__.py) and rounds with `find_range`
 * (https://github.com/DataBiosphere/azul/blob/develop/src/azul/lib/iterators.py). Returns numbers only; the app words
 * the range, e.g. "1,000+" or "Less than 50".
 * @param reportedCount - Count reported by Azul with `registered_access=1`.
 * @returns The range: the previous bound, inclusive, and the reported count, exclusive.
 * @throws Error naming the value, if it isn't one of Azul's bounds, e.g. an exact count.
 */
export function getRegisteredAccessCountRange(
  reportedCount: number,
): RegisteredAccessCountRange {
  // A value that isn't a positive whole number can't be a bound, and would never end the loop if it were infinite.
  if (!Number.isSafeInteger(reportedCount) || reportedCount <= 0)
    throwNotRegisteredAccessBound(reportedCount);
  let lowerBound = 0;
  let upperBound = REGISTERED_ACCESS_FIRST_BOUND;
  let factor = 2;
  while (upperBound < reportedCount) {
    lowerBound = upperBound;
    upperBound *= factor;
    factor = factor === 2 ? 5 : 2;
  }
  if (upperBound !== reportedCount)
    throwNotRegisteredAccessBound(reportedCount);
  return { lowerBound, upperBound };
}

/**
 * Throws an error naming a value that isn't one of Azul's registered-access count bounds.
 * @param value - The value.
 */
function throwNotRegisteredAccessBound(value: number): never {
  throw new Error(
    `${value} isn't one of Azul's registered-access count bounds (50, 100, 500, 1000, 5000, …)`,
  );
}
