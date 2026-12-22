import type { RangeCategoryView } from "../src/common/categories/views/range/types";
import { isSelectCategoryView } from "../src/common/categories/views/select/typeGuards";
import { SELECTED_VALUE_STATE } from "../src/common/categories/views/select/types";
import { markFixedFilterValues } from "../src/common/categories/views/select/utils";
import type { CategoryView } from "../src/common/categories/views/types";
import type {
  SelectCategoryValueView,
  SelectCategoryView,
} from "../src/common/entities";

const ACCESS = "accessible";
const CONSENT = "consentCode";

const RANGE_VIEW: RangeCategoryView = {
  key: "age",
  label: "Age",
  max: 90,
  min: 0,
  selectedMax: null,
  selectedMin: null,
};

describe("markFixedFilterValues", () => {
  it("should select and mark a fixed value as fixed", () => {
    const [view] = markFixedFilterValues(
      [buildAccessView([])],
      [{ id: ACCESS, value: [true] }],
    );
    expect(getValue(view, true)).toMatchObject({
      selected: true,
      selectedState: SELECTED_VALUE_STATE.FIXED,
    });
  });

  it.each([
    ["a boolean", true, "true"],
    ["a number", 1, "1"],
  ])(
    "should mark a string key as fixed when the fixed value is %s with the same string",
    (_, fixedValue, key) => {
      // The TanStack adapter keys each value by its string, while the table's filter value keeps its type.
      const [view] = markFixedFilterValues(
        [buildSelectView(ACCESS, [buildValue(key, "Granted", false)])],
        [{ id: ACCESS, value: [fixedValue] }],
      );
      expect(getValue(view, key)).toMatchObject({
        selected: true,
        selectedState: SELECTED_VALUE_STATE.FIXED,
      });
    },
  );

  it("should mark the user's other selected value as not applied", () => {
    const [view] = markFixedFilterValues(
      [buildAccessView([false])],
      [{ id: ACCESS, value: [true] }],
    );
    expect(getValue(view, false)).toMatchObject({
      selected: true,
      selectedState: SELECTED_VALUE_STATE.NOT_APPLIED,
    });
  });

  it("should mark a user's value that equals the fixed value as fixed", () => {
    const [view] = markFixedFilterValues(
      [buildAccessView([true])],
      [{ id: ACCESS, value: [true] }],
    );
    expect(getValue(view, true)?.selectedState).toBe(
      SELECTED_VALUE_STATE.FIXED,
    );
  });

  it("should mark an unselected value of the fixed category as excluded, with the fixed values' labels", () => {
    const [view] = markFixedFilterValues(
      [buildAccessView([])],
      [{ id: ACCESS, value: [true] }],
    );
    expect(getValue(view, false)).toEqual({
      count: 2,
      fixedLabels: ["Granted"],
      key: false,
      label: "Required",
      selected: false,
      selectedState: SELECTED_VALUE_STATE.EXCLUDED,
    });
  });

  it("should return categories without a fixed filter, and range views, unchanged", () => {
    const consentView = buildSelectView(CONSENT, [
      buildValue("GRU", "GRU", true),
    ]);
    const categoryViews: CategoryView[] = [
      buildAccessView([]),
      consentView,
      RANGE_VIEW,
    ];
    const [, consent, range] = markFixedFilterValues(categoryViews, [
      { id: ACCESS, value: [true] },
    ]);
    expect(consent).toBe(consentView);
    expect(range).toBe(RANGE_VIEW);
  });

  it("should give a value that isn't fixed the labels of several fixed values, in the fixed filter's order", () => {
    const [view] = markFixedFilterValues(
      [
        buildSelectView(CONSENT, [
          buildValue("GRU", "General research use", false),
          buildValue("HMB", "Health/medical/biomedical", false),
          buildValue("NPU", "Not-for-profit use", false),
        ]),
      ],
      [{ id: CONSENT, value: ["NPU", "GRU"] }],
    );
    expect(getValue(view, "HMB")?.fixedLabels).toEqual([
      "Not-for-profit use",
      "General research use",
    ]);
  });

  it("should label a fixed value that isn't one of the category's values by its string", () => {
    const [view] = markFixedFilterValues(
      [buildSelectView(ACCESS, [buildValue(false, "Required", false)])],
      [{ id: ACCESS, value: [true] }],
    );
    expect(getValue(view, false)?.fixedLabels).toEqual(["true"]);
  });

  it("should return the input when there are no fixed filters", () => {
    const categoryViews = [buildAccessView([false])];
    expect(markFixedFilterValues(categoryViews, [])).toBe(categoryViews);
  });
});

/**
 * Returns the Access category view, with the given values selected.
 * @param selectedKeys - Keys of the values the user selected.
 * @returns Access category view.
 */
function buildAccessView(selectedKeys: boolean[]): SelectCategoryView {
  return buildSelectView(ACCESS, [
    buildValue(true, "Granted", selectedKeys.includes(true)),
    buildValue(false, "Required", selectedKeys.includes(false)),
  ]);
}

/**
 * Returns a select category view.
 * @param key - Category key.
 * @param values - Value views.
 * @returns Select category view.
 */
function buildSelectView(
  key: string,
  values: SelectCategoryValueView[],
): SelectCategoryView {
  return { key, label: key, values };
}

/**
 * Returns a value view with a count of 2.
 * @param key - Value key.
 * @param label - Value label.
 * @param selected - Whether the user selected the value.
 * @returns Value view.
 */
function buildValue(
  key: unknown,
  label: string,
  selected: boolean,
): SelectCategoryValueView {
  return { count: 2, key, label, selected };
}

/**
 * Returns the value view with the given key from a select category view.
 * @param view - Category view.
 * @param key - Value key.
 * @returns The value view, if any.
 */
function getValue(
  view: CategoryView,
  key: unknown,
): SelectCategoryValueView | undefined {
  if (!isSelectCategoryView(view))
    throw new Error("Not a select category view");
  return view.values.find((value) => value.key === key);
}
