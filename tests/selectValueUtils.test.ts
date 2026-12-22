import { SELECTED_VALUE_STATE } from "../src/common/categories/views/select/types";
import {
  canToggleValue,
  getDisplayCount,
  getNotAppliedTagTooltip,
  getValueTooltip,
} from "../src/common/categories/views/select/utils";
import type { SelectCategoryValueView } from "../src/common/entities";

const VALUE: SelectCategoryValueView = {
  count: 3,
  key: "false",
  label: "Required",
  selected: false,
};

const EXCLUDED_VALUE: SelectCategoryValueView = {
  ...VALUE,
  fixedLabels: ["Granted"],
  selectedState: SELECTED_VALUE_STATE.EXCLUDED,
};

const FIXED_VALUE: SelectCategoryValueView = {
  ...VALUE,
  key: "true",
  label: "Granted",
  selected: true,
  selectedState: SELECTED_VALUE_STATE.FIXED,
};

const NOT_APPLIED_VALUE: SelectCategoryValueView = {
  ...EXCLUDED_VALUE,
  selected: true,
  selectedState: SELECTED_VALUE_STATE.NOT_APPLIED,
};

describe("canToggleValue", () => {
  it.each([
    ["an unmarked", VALUE, true],
    ["a not applied", NOT_APPLIED_VALUE, true],
    ["a fixed", FIXED_VALUE, false],
    ["an excluded", EXCLUDED_VALUE, false],
  ])("should return %s value's toggle state", (_, value, expected) => {
    expect(canToggleValue(value)).toBe(expected);
  });
});

describe("getDisplayCount", () => {
  it.each([
    ["an unmarked", VALUE, 3],
    ["a fixed", FIXED_VALUE, 3],
    ["an excluded", EXCLUDED_VALUE, 0],
    ["a not applied", NOT_APPLIED_VALUE, 0],
  ])("should return %s value's count", (_, value, expected) => {
    expect(getDisplayCount(value)).toBe(expected);
  });
});

describe("getValueTooltip", () => {
  it.each([
    [
      ["Granted"],
      "This list only shows Granted, so Required can't be applied.",
    ],
    [
      ["Granted", "Pending"],
      "This list only shows Granted or Pending, so Required can't be applied.",
    ],
    [
      ["Granted", "Pending", "Open"],
      "This list only shows Granted, Pending or Open, so Required can't be applied.",
    ],
  ])("should list the fixed values %j", (fixedLabels, expected) => {
    expect(getValueTooltip({ ...EXCLUDED_VALUE, fixedLabels })).toBe(expected);
  });

  it("should say why a not applied value can't be applied", () => {
    expect(getValueTooltip(NOT_APPLIED_VALUE)).toBe(
      "This list only shows Granted, so Required can't be applied.",
    );
  });

  it.each([
    ["an unmarked", VALUE],
    ["a fixed", FIXED_VALUE],
  ])("should return no tooltip for %s value", (_, value) => {
    expect(getValueTooltip(value)).toBe("");
  });
});

describe("getNotAppliedTagTooltip", () => {
  it("should say the value isn't applied, and list the fixed values", () => {
    expect(
      getNotAppliedTagTooltip({
        ...NOT_APPLIED_VALUE,
        fixedLabels: ["Granted", "Pending"],
      }),
    ).toBe("Required isn't applied: this list only shows Granted or Pending.");
  });
});
