import { unionFilters } from "../src/common/filters/utils";

describe("unionFilters", () => {
  it("should add a request filter's values to the user's values on the same category", () => {
    expect(
      unionFilters(
        [{ categoryKey: "accessible", value: ["false"] }],
        [{ categoryKey: "accessible", value: ["true"] }],
      ),
    ).toEqual([{ categoryKey: "accessible", value: ["false", "true"] }]);
  });

  it("should not repeat a value the user and the request filter share", () => {
    expect(
      unionFilters(
        [{ categoryKey: "accessible", value: ["true"] }],
        [{ categoryKey: "accessible", value: ["true"] }],
      ),
    ).toEqual([{ categoryKey: "accessible", value: ["true"] }]);
  });

  it("should add a request filter on a category the user hasn't filtered, after the user's filters", () => {
    expect(
      unionFilters(
        [{ categoryKey: "consentCode", value: ["c2"] }],
        [{ categoryKey: "accessible", value: ["true"] }],
      ),
    ).toEqual([
      { categoryKey: "consentCode", value: ["c2"] },
      { categoryKey: "accessible", value: ["true"] },
    ]);
  });

  it("should return the user's filters when there are no request filters", () => {
    const filterState = [{ categoryKey: "consentCode", value: ["c2"] }];
    expect(unionFilters(filterState, [])).toBe(filterState);
  });
});
