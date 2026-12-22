import { getRegisteredAccessCountRange } from "../src/apis/azul/registeredAccess/utils";

describe("getRegisteredAccessCountRange", () => {
  it.each([
    [50, 0],
    [100, 50],
    [500, 100],
    [1000, 500],
    [5000, 1000],
    [10000, 5000],
    [50000, 10000],
    [100000, 50000],
    [500000, 100000],
  ])(
    "returns the range of a reported count of %i, starting at %i",
    (reportedCount, lowerBound) => {
      expect(getRegisteredAccessCountRange(reportedCount)).toEqual({
        lowerBound,
        upperBound: reportedCount,
      });
    },
  );

  it.each([3000, 0, 49, 75, 5.5, Infinity, -50])(
    "throws an error naming %p, which isn't one of Azul's bounds",
    (value) => {
      expect(() => getRegisteredAccessCountRange(value)).toThrow(
        `${value} isn't one of Azul's registered-access count bounds`,
      );
    },
  );
});
