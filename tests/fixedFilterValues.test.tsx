import { jest } from "@jest/globals";
import { chipClasses } from "@mui/material";
import "@testing-library/jest-dom";
import { fireEvent, render, screen, within } from "@testing-library/react";
import { SELECTED_VALUE_CLASS_NAME } from "../src/common/categories/views/select/constants";
import { SELECTED_VALUE_STATE } from "../src/common/categories/views/select/types";
import { VIEW_KIND } from "../src/common/categories/views/types";
import type {
  SelectCategoryValueView,
  SelectCategoryView,
} from "../src/common/entities";
import { Filters } from "../src/components/Filter/components/Filters/filters";
import { STEP } from "../src/components/Filter/components/SearchAllFilters/common/constants";
import {
  ITEM_TYPE,
  type ValueItem,
} from "../src/components/Filter/components/SearchAllFilters/common/entities";
import {
  applyMenuFilter,
  toggleValue,
} from "../src/components/Filter/components/SearchAllFilters/common/utils";
import SearchAllFiltersListItem from "../src/components/Filter/components/SearchAllFilters/components/VariableSizeListItem/variableSizeListItem";
import { getNextValueIndex } from "../src/components/Filter/components/SearchAllFilters/hooks/UseHighlight/utils";
import FilterListItem from "../src/components/Filter/components/VariableSizeListItem/variableSizeListItem";
import { FILTER_CHIP_STATUS } from "../src/contracts/cc/FilterChip/constants";
import { TEST_IDS } from "../src/tests/testIds";

const ACCESS = "accessible";

const FIXED_VALUE: SelectCategoryValueView = {
  count: 1,
  key: true,
  label: "Granted",
  selected: true,
  selectedState: SELECTED_VALUE_STATE.FIXED,
};

const NOT_APPLIED_VALUE: SelectCategoryValueView = {
  count: 2,
  fixedLabels: ["Granted"],
  key: false,
  label: "Required",
  selected: true,
  selectedState: SELECTED_VALUE_STATE.NOT_APPLIED,
};

const EXCLUDED_VALUE: SelectCategoryValueView = {
  ...NOT_APPLIED_VALUE,
  selected: false,
  selectedState: SELECTED_VALUE_STATE.EXCLUDED,
};

const VALUE_TOOLTIP =
  "This list only shows Granted, so Required can't be applied.";

const ACCESS_VIEW: SelectCategoryView = {
  key: ACCESS,
  label: "Access",
  values: [FIXED_VALUE, NOT_APPLIED_VALUE],
};

describe("Filters with a fixed filter", () => {
  it("should draw the fixed tag with no delete icon and no remove text", () => {
    render(
      <Filters
        categoryFilters={[{ categoryViews: [ACCESS_VIEW] }]}
        onFilter={jest.fn()}
      />,
    );
    const chip = getChip("Granted");
    expect(chip).not.toHaveClass(chipClasses.deletable);
    expect(chip.querySelector(`.${chipClasses.deleteIcon}`)).toBeNull();
    expect(within(chip).queryByText("Remove filter:")).toBeNull();
    expect(chip).toHaveAttribute("data-status", FILTER_CHIP_STATUS.FIXED);
  });

  it("should remove the not applied value when its tag's close icon is clicked", () => {
    const onFilter = jest.fn();
    render(
      <Filters
        categoryFilters={[{ categoryViews: [ACCESS_VIEW] }]}
        onFilter={onFilter}
      />,
    );
    const chip = getChip("Required");
    expect(chip).toHaveAttribute("data-status", FILTER_CHIP_STATUS.NOT_APPLIED);
    const deleteIcon = chip.querySelector(`.${chipClasses.deleteIcon}`);
    if (!deleteIcon) throw new Error("No delete icon");
    fireEvent.click(deleteIcon);
    expect(onFilter).toHaveBeenCalledWith(ACCESS, false, false);
  });
});

describe("Filters with a not applied value", () => {
  it("should show why the not applied tag isn't applied when it is hovered", async () => {
    render(
      <Filters
        categoryFilters={[{ categoryViews: [ACCESS_VIEW] }]}
        onFilter={jest.fn()}
      />,
    );
    fireEvent.mouseOver(getChip("Required"));
    expect(await screen.findByRole("tooltip")).toHaveTextContent(
      "Required isn't applied: this list only shows Granted.",
    );
  });
});

describe("Filter menu items with an excluded or not applied value", () => {
  it.each([
    ["filter menu", renderFilterListItem],
    ["search results", renderSearchAllFiltersListItem],
  ])(
    "should mark an excluded value in the %s, show a count of zero, and not filter on click",
    (_, renderItem) => {
      const onFilter = jest.fn();
      renderItem(EXCLUDED_VALUE, onFilter);
      const item = screen.getByTestId(TEST_IDS.FILTER_ITEM);
      expect(item).toHaveClass(SELECTED_VALUE_CLASS_NAME.EXCLUDED);
      expect(item).toHaveAttribute(
        "data-status",
        SELECTED_VALUE_STATE.EXCLUDED,
      );
      expect(screen.getByTestId(TEST_IDS.FILTER_COUNT)).toHaveTextContent("0");
      fireEvent.click(item);
      expect(onFilter).not.toHaveBeenCalled();
    },
  );

  it.each([
    ["filter menu", renderFilterListItem],
    ["search results", renderSearchAllFiltersListItem],
  ])(
    "should show a not applied value's count as zero in the %s, and deselect it on click",
    (_, renderItem) => {
      const onFilter = jest.fn();
      renderItem(NOT_APPLIED_VALUE, onFilter);
      expect(screen.getByTestId(TEST_IDS.FILTER_COUNT)).toHaveTextContent("0");
      fireEvent.click(screen.getByTestId(TEST_IDS.FILTER_ITEM));
      // The search results also pass the search term, so only the first five arguments are compared.
      expect(onFilter.mock.calls[0].slice(0, 5)).toEqual([
        ACCESS,
        false,
        false,
        undefined,
        VIEW_KIND.SELECT,
      ]);
    },
  );

  it.each([
    ["filter menu", renderFilterListItem],
    ["search results", renderSearchAllFiltersListItem],
  ])(
    "should show why an excluded value can't be applied when it is hovered in the %s",
    async (_, renderItem) => {
      renderItem(EXCLUDED_VALUE, jest.fn());
      fireEvent.mouseOver(screen.getByTestId(TEST_IDS.FILTER_ITEM));
      expect(await screen.findByRole("tooltip")).toHaveTextContent(
        VALUE_TOOLTIP,
      );
    },
  );
});

describe("Filter menu items with a fixed value", () => {
  it("should mark and tick a fixed value in the filter menu, and not filter on click", () => {
    const onFilter = jest.fn();
    render(
      <FilterListItem
        categoryKey={ACCESS}
        matchedItem={{ labelRanges: [], score: 0, value: FIXED_VALUE }}
        onFilter={onFilter}
        onUpdateItemSizeByItemKey={jest.fn()}
        style={{}}
      />,
    );
    assertFixedAndTicked(onFilter);
  });

  it("should mark and tick a fixed value in the search results, and not filter on click", () => {
    const onFilter = jest.fn();
    render(
      <SearchAllFiltersListItem
        highlighted={false}
        id="option-0"
        item={buildValueItem(FIXED_VALUE)}
        onFilter={onFilter}
        onUpdateItemSizeByItemKey={jest.fn()}
        style={{}}
      />,
    );
    assertFixedAndTicked(onFilter);
  });
});

describe("Search all filters keyboard with an excluded value", () => {
  it("should not filter when Enter toggles an excluded value", () => {
    const onFilter = jest.fn();
    toggleValue(buildValueItem(EXCLUDED_VALUE), onFilter);
    expect(onFilter).not.toHaveBeenCalled();
  });

  it("should skip an excluded value when the arrow keys move the highlight", () => {
    // Category header, Granted (fixed), Required (excluded), Open (not applied).
    const openValue = { ...NOT_APPLIED_VALUE, key: "open", label: "Open" };
    const items = applyMenuFilter(
      [{ ...ACCESS_VIEW, values: [FIXED_VALUE, EXCLUDED_VALUE, openValue] }],
      "",
    );
    const openIndex = items.findIndex(
      (item) => item.type === ITEM_TYPE.VALUE && item.value.key === "open",
    );
    expect(getNextValueIndex(items, -1, STEP.NEXT)).toBe(openIndex);
    expect(getNextValueIndex(items, openIndex, STEP.PREVIOUS)).toBe(openIndex);
  });
});

describe("Search all filters keyboard with a fixed value", () => {
  it("should not filter when Enter toggles a fixed value", () => {
    const onFilter = jest.fn();
    toggleValue(buildValueItem(FIXED_VALUE), onFilter);
    expect(onFilter).not.toHaveBeenCalled();
  });

  it("should skip a fixed value when the arrow keys move the highlight", () => {
    // Category header, Granted (fixed), Required.
    const items = applyMenuFilter([ACCESS_VIEW], "");
    const requiredIndex = items.findIndex(
      (item) => item.type === ITEM_TYPE.VALUE && item.value.key === false,
    );
    expect(getNextValueIndex(items, -1, STEP.NEXT)).toBe(requiredIndex);
    expect(getNextValueIndex(items, requiredIndex, STEP.NEXT)).toBe(
      requiredIndex,
    );
    expect(getNextValueIndex(items, requiredIndex, STEP.PREVIOUS)).toBe(
      requiredIndex,
    );
  });
});

/**
 * Asserts the rendered filter item is marked fixed and ticked, and that clicking it doesn't filter.
 * @param onFilter - The item's filter function.
 */
function assertFixedAndTicked(onFilter: jest.Mock): void {
  const item = screen.getByTestId(TEST_IDS.FILTER_ITEM);
  expect(item).not.toHaveClass("Mui-disabled");
  expect(item).toHaveClass(SELECTED_VALUE_CLASS_NAME.FIXED);
  expect(item).toHaveAttribute("data-status", SELECTED_VALUE_STATE.FIXED);
  expect(within(item).getByRole("checkbox", { hidden: true })).toBeChecked();
  fireEvent.click(item);
  expect(onFilter).not.toHaveBeenCalled();
}

/**
 * Renders a filter menu item for an Access value.
 * @param value - Value view.
 * @param onFilter - The item's filter function.
 */
function renderFilterListItem(
  value: SelectCategoryValueView,
  onFilter: jest.Mock,
): void {
  render(
    <FilterListItem
      categoryKey={ACCESS}
      matchedItem={{ labelRanges: [], score: 0, value }}
      onFilter={onFilter}
      onUpdateItemSizeByItemKey={jest.fn()}
      style={{}}
    />,
  );
}

/**
 * Renders a search results item for an Access value.
 * @param value - Value view.
 * @param onFilter - The item's filter function.
 */
function renderSearchAllFiltersListItem(
  value: SelectCategoryValueView,
  onFilter: jest.Mock,
): void {
  render(
    <SearchAllFiltersListItem
      highlighted={false}
      id="option-0"
      item={buildValueItem(value)}
      onFilter={onFilter}
      onUpdateItemSizeByItemKey={jest.fn()}
      style={{}}
    />,
  );
}

/**
 * Returns a search results value item for the Access category.
 * @param value - Value view.
 * @returns Value item.
 */
function buildValueItem(value: SelectCategoryValueView): ValueItem {
  return {
    categoryKey: ACCESS,
    categoryLabel: "Access",
    key: `${ACCESS}-${String(value.key)}`,
    type: ITEM_TYPE.VALUE,
    value,
  };
}

/**
 * Returns the filter tag chip with the given label.
 * @param label - Chip label.
 * @returns Chip root element.
 */
function getChip(label: string): HTMLElement {
  const chip = screen
    .getByText(label)
    .closest<HTMLElement>(`.${chipClasses.root}`);
  if (!chip) throw new Error(`No chip labelled ${label}`);
  return chip;
}
