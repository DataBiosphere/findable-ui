import { Divider } from "@mui/material";
import { Fragment, JSX, useEffect, useRef, useState } from "react";
import { isRangeCategoryView } from "../../../../common/categories/views/range/typeGuards";
import { SELECTED_VALUE_STATE } from "../../../../common/categories/views/select/types";
import { getNotAppliedTagTooltip } from "../../../../common/categories/views/select/utils";
import { CategoryView } from "../../../../common/categories/views/types";
import { CategoryTag, FixedCategoryTag } from "../../../../common/entities";
import { TrackFilterOpenedFunction } from "../../../../config/entities";
import { OnFilterFn } from "../../../../hooks/useCategoryFilter";
import { useWindowResize } from "../../../../hooks/useWindowResize";
import { TYPOGRAPHY_PROPS } from "../../../../styles/common/mui/typography";
import { TEST_IDS } from "../../../../tests/testIds";
import { useDrawer } from "../../../common/Drawer/provider/hook";
import { BaseComponentProps } from "../../../types";
import { Filter } from "../Filter/filter";
import { buildRangeTag } from "../FilterTag/utils";
import { FilterTags } from "../FilterTags/filterTags";
import { SURFACE_TYPE } from "../surfaces/types";
import { Filters as FilterList, StyledTypography } from "./filters.styles";

/**
 * Group of category views shown together in the filters, with an optional label.
 */
export interface CategoryFilter {
  categoryViews: CategoryView[];
  label?: string;
}

/**
 * Props for the Filters component.
 */
export interface FiltersProps extends BaseComponentProps {
  categoryFilters: CategoryFilter[];
  disabled?: boolean; // Global disabling of filters.
  onFilter: OnFilterFn;
  surfaceType?: SURFACE_TYPE;
  trackFilterOpened?: TrackFilterOpenedFunction;
}

/**
 * Returns filter tags for the given category view. A fixed value's tag has no remove function, and the tag of a value that
 * a fixed filter replaces is marked not applied.
 * @param categoryView - View model of category to display.
 * @param onFilter - Function to execute on selection or removal of category value.
 * @returns Array of filter tags.
 */
function buildFilterTags(
  categoryView: CategoryView,
  onFilter: OnFilterFn,
): (CategoryTag | FixedCategoryTag)[] {
  // Handle range category views
  if (isRangeCategoryView(categoryView)) {
    return buildRangeTag(categoryView, onFilter);
  }

  // Handle select category views.
  const { key: categoryKey, values } = categoryView;
  return values
    .filter(({ selected }) => selected)
    .map((value) => {
      const { key: categoryValueKey, label, selected, selectedState } = value;
      if (selectedState === SELECTED_VALUE_STATE.FIXED) {
        return { label, selectedState };
      }
      if (selectedState === SELECTED_VALUE_STATE.NOT_APPLIED) {
        return {
          label,
          onRemove: () => onFilter(categoryKey, categoryValueKey, !selected),
          selectedState,
          tooltip: getNotAppliedTagTooltip(value),
        };
      }
      return {
        label: label,
        onRemove: () => onFilter(categoryKey, categoryValueKey, !selected),
      };
    });
}

/**
 * Returns filter tags element for the given category view.
 * @param categoryView - View model of category to display.
 * @param onFilter - Function to execute on selection or removal of category value.
 * @returns Filter tags element.
 */
function renderFilterTags(
  categoryView: CategoryView,
  onFilter: OnFilterFn,
): JSX.Element {
  const tags = buildFilterTags(categoryView, onFilter);
  return <FilterTags tags={tags} />;
}

/**
 * Filters: each group of category views, separated by dividers and headed by its label when it has one, with a filter per category view followed by tags of its selected values or range.
 * In the drawer, the list's height fills the window below it and updates on window resize. Closing a filter panel from its backdrop, with Escape, or with its close button also closes the enclosing drawer, if any.
 * @param props - Component props.
 * @param props.categoryFilters - Category filter groups.
 * @param props.className - Class name applied to the filters list.
 * @param props.disabled - Whether pointer interaction with all filters is blocked; keyboard interaction is not. Defaults to false.
 * @param props.onFilter - Function invoked when a filter value is toggled, a range is submitted, or a tag is removed.
 * @param props.surfaceType - Filter surface type; defaults to the menu.
 * @param props.trackFilterOpened - Function invoked with the category when a filter panel is opened.
 * @returns The filters.
 */
export const Filters = ({
  categoryFilters,
  className,
  disabled = false,
  onFilter,
  surfaceType = SURFACE_TYPE.MENU,
  trackFilterOpened,
}: FiltersProps): JSX.Element => {
  const { onClose } = useDrawer();
  const { height: windowHeight } = useWindowResize();
  const filterListRef = useRef<HTMLDivElement>(null);
  const [height, setHeight] = useState<number>(0);

  useEffect(() => {
    setHeight(calculateListHeight(windowHeight, filterListRef.current));
  }, [windowHeight]);

  return (
    <FilterList
      className={className}
      data-testid={TEST_IDS.FILTERS}
      disabled={disabled}
      height={height}
      ref={filterListRef}
      surfaceType={surfaceType}
    >
      {categoryFilters.map(({ categoryViews, label }, i) => (
        <Fragment key={i}>
          {i !== 0 && <Divider />}
          {label && (
            <StyledTypography
              color={TYPOGRAPHY_PROPS.COLOR.INK_LIGHT}
              component="div"
              variant={TYPOGRAPHY_PROPS.VARIANT.UPPERCASE_500}
            >
              {label}
            </StyledTypography>
          )}
          {categoryViews.map((categoryView) => (
            <Filter
              key={categoryView.key}
              categorySection={label}
              categoryView={categoryView}
              closeAncestor={onClose}
              onFilter={onFilter}
              surfaceType={surfaceType}
              trackFilterOpened={trackFilterOpened}
              tags={renderFilterTags(categoryView, onFilter)}
            />
          ))}
        </Fragment>
      ))}
    </FilterList>
  );
};

/**
 * Returns given height of filter list.
 * @param windowHeight - Window height.
 * @param filterListEl - Filter list element.
 * @returns calculated height.
 */
function calculateListHeight(
  windowHeight: number,
  filterListEl: HTMLDivElement | null,
): number {
  return windowHeight - (filterListEl?.getBoundingClientRect()?.top ?? 0);
}
