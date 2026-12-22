import { jest } from "@jest/globals";
import type { ColumnFiltersState, Table } from "@tanstack/react-table";
import { renderHook } from "@testing-library/react";
import { isSelectCategoryView } from "../src/common/categories/views/select/typeGuards";
import { SELECTED_VALUE_STATE } from "../src/common/categories/views/select/types";
import type { CategoryView } from "../src/common/categories/views/types";
import type { CategoryGroup } from "../src/config/entities";

const CATEGORY_VIEWS: CategoryView[] = [
  {
    key: "accessible",
    label: "Access",
    values: [
      { count: 1, key: true, label: "Granted", selected: false },
      { count: 2, key: false, label: "Required", selected: true },
    ],
  },
];

const CATEGORY_GROUPS: CategoryGroup[] = [
  {
    categoryConfigs: [{ key: "accessible", label: "Access" }],
    label: "Dataset",
  },
];

const FIXED_COLUMN_FILTERS: ColumnFiltersState = [
  { id: "accessible", value: [true] },
];

jest.unstable_mockModule("../src/hooks/useExploreState", () => ({
  useExploreState: jest.fn(() => ({
    exploreState: {
      categoryGroups: CATEGORY_GROUPS,
      categoryViews: CATEGORY_VIEWS,
    },
  })),
}));

const { buildEntityListFilters } =
  await import("../src/views/ExploreView/entityList/filters/hooks/UseFilters/utils");
const { useFilters } =
  await import("../src/views/ExploreView/entityList/filters/hooks/UseFilters/hook");

describe("buildEntityListFilters", () => {
  it("should group the marked views by the category groups", () => {
    const { categoryFilters, categoryViews } = buildEntityListFilters(
      CATEGORY_VIEWS,
      CATEGORY_GROUPS,
      FIXED_COLUMN_FILTERS,
    );
    expect(getSelectedStates(categoryViews)).toEqual([
      SELECTED_VALUE_STATE.FIXED,
      SELECTED_VALUE_STATE.NOT_APPLIED,
    ]);
    expect(categoryFilters).toEqual([{ categoryViews, label: "Dataset" }]);
  });
});

describe("useFilters", () => {
  it("should mark the explore state's views with the table's fixedColumnFilters option", () => {
    const table = {
      options: { fixedColumnFilters: FIXED_COLUMN_FILTERS },
    } as unknown as Table<unknown>;
    const { result } = renderHook(() => useFilters(table));
    expect(getSelectedStates(result.current.categoryViews)).toEqual([
      SELECTED_VALUE_STATE.FIXED,
      SELECTED_VALUE_STATE.NOT_APPLIED,
    ]);
  });

  it("should drop the marks when the same table's option is removed", () => {
    // The explore view keeps one table across entities, so moving from My studies to Find studies changes the option
    // on the same table object.
    const table = {
      options: { fixedColumnFilters: FIXED_COLUMN_FILTERS },
    } as unknown as Table<unknown>;
    const { rerender, result } = renderHook(() => useFilters(table));
    table.options.fixedColumnFilters = undefined;
    rerender();
    expect(result.current.categoryViews).toBe(CATEGORY_VIEWS);
  });

  it("should leave the views unmarked on a table without the option", () => {
    const table = { options: {} } as unknown as Table<unknown>;
    const { result } = renderHook(() => useFilters(table));
    expect(result.current.categoryViews).toBe(CATEGORY_VIEWS);
  });
});

/**
 * Returns the selected state of each value of the first category view.
 * @param categoryViews - Category views.
 * @returns Selected states.
 */
function getSelectedStates(categoryViews: CategoryView[]): unknown[] {
  const [view] = categoryViews;
  if (!isSelectCategoryView(view))
    throw new Error("Not a select category view");
  return view.values.map(({ selectedState }) => selectedState);
}
