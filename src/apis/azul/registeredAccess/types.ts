/**
 * Range of an exact count that Azul reports, in registered access, as its bucket's upper bound.
 */
export interface RegisteredAccessCountRange {
  lowerBound: number; // Inclusive; 0 for the first bucket.
  upperBound: number; // Exclusive; the reported count.
}
