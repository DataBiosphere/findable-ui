import { Stack } from "@mui/material";
import { Fragment, JSX, useEffect, useMemo } from "react";
import { track } from "../../common/analytics/analytics";
import { EVENT_NAME, EVENT_PARAM } from "../../common/analytics/entities";
import { CategoryView, VIEW_KIND } from "../../common/categories/views/types";
import { CategoryKey, CategoryValueKey } from "../../common/entities";
import { DrawerProvider } from "../../components/common/Drawer/provider/provider";
import { ClearAllFilters } from "../../components/Filter/components/ClearAllFilters/clearAllFilters";
import { FilterSort } from "../../components/Filter/components/controls/Controls/components/FilterSort/filterSort";
import {
  CategoryFilter,
  Filters,
} from "../../components/Filter/components/Filters/filters";
import { SearchAllFilters } from "../../components/Filter/components/SearchAllFilters/searchAllFilters";
import { SURFACE_TYPE } from "../../components/Filter/components/surfaces/types";
import { useViewToggle } from "../../components/Index/components/EntityView/components/controls/ViewToggle/hooks/UseViewToggle/hook";
import { EntityViewContext } from "../../components/Index/components/EntityView/context/context";
import { Index as IndexView } from "../../components/Index/indexView";
import { SidebarLabel } from "../../components/Layout/components/Sidebar/components/SidebarLabel/sidebarLabel";
import { Sidebar } from "../../components/Layout/components/Sidebar/sidebar";
import { CategoryGroup } from "../../config/entities";
import { useStateSyncManager } from "../../hooks/stateSyncManager/hook";
import { useBreakpoint } from "../../hooks/useBreakpoint";
import { useConfig } from "../../hooks/useConfig";
import { useExploreState } from "../../hooks/useExploreState";
import { useCatalogParam } from "../../providers/catalog/hook";
import { useSetExploreList } from "../../providers/exploreList/hooks/UseSetExploreList/hook";
import { ExploreActionKind } from "../../providers/exploreState";
import { clearMeta } from "../../providers/exploreState/actions/clearMeta/dispatch";
import { stateToUrl } from "../../providers/exploreState/actions/stateToUrl/dispatch";
import { urlToState } from "../../providers/exploreState/actions/urlToState/dispatch";
import { SELECT_CATEGORY_KEY } from "../../providers/exploreState/constants";
import { TEST_IDS } from "../../tests/testIds";
import { ARIA_LABEL } from "./constants";
import { DataSelector } from "./entityList/data/selector/dataSelector";
import { StyledGrid, StyledStack } from "./entityList/filters/filters.styles";
import { TableSelector } from "./entityList/table/selector/tableSelector";
import { useRestoreCatalogParam } from "./hooks/UseRestoreCatalogParam/hook";
import { useUpdateFilterSort } from "./hooks/UseUpdateFilterSort/hook";
import { useValidateFilterParam } from "./hooks/UseValidateFilterParam/hook";
import type { ExploreViewProps } from "./types";
import { ToggleButtonGroup } from "./ui/slots/ToggleButtonGroup/toggleButtonGroup";
import { StyledBox } from "./ui/slots/ToggleButtonGroup/toggleButtonGroup.styles";
import { buildStateSyncManagerContext } from "./utils";

/**
 * Renders the explore page: the entity list, plus the filter sidebar when there are categories to filter by.
 * Fetches the entity list, keeps explore state in sync with the URL, and tracks the selected entity type.
 * @param props - Component props.
 * @returns The explore view.
 */
export const ExploreView = (props: ExploreViewProps): JSX.Element => {
  const { mdDown } = useBreakpoint();
  // The view mode is kept here, above the entity list table, so it stays the same when the entity changes.
  const { onChange, viewMode, viewStatus } = useViewToggle();
  const { config, entityConfig } = useConfig(); // Get app level config.
  const { exploreDispatch, exploreState } = useExploreState(); // Get the useReducer state and dispatch for "Explore".
  const catalog = useCatalogParam();
  const { trackingConfig } = config;
  const { label } = entityConfig;
  const { categoryGroups, categoryViews, loading, tabValue } = exploreState;
  useValidateFilterParam();
  const { data, entityListType } = props;
  useSetExploreList(entityListType);
  const categoryFilters = useMemo(
    () => buildCategoryFilters(categoryViews, categoryGroups),
    [categoryGroups, categoryViews],
  );
  const {
    enabled: filterSortEnabled,
    filterSort,
    onFilterSortChange,
  } = useUpdateFilterSort();

  /**
   * State sync manager.
   * Handles state synchronization between the explore state and the URL.
   */
  useStateSyncManager({
    actions: { clearMeta, stateToUrl, urlToState },
    dispatch: exploreDispatch,
    state: buildStateSyncManagerContext(exploreState, entityListType, catalog),
  });
  useRestoreCatalogParam(catalog, exploreDispatch);

  /**
   * Callback fired when selected state of a category value is toggled.
   * @param fromSearchAll - Indication if the filter was originated from the search all field.
   * @param categoryKey - The category being filtered.
   * @param selectedCategoryValue - The value to set or clear.
   * @param selected - Indication of whether the selected value is being set or cleared.
   * @param categorySection - Name of group the category is in.
   * @param viewKind - View kind.
   * @param searchTerm - Search term used to find the value.
   */
  const onFilterChange = (
    fromSearchAll: boolean,
    categoryKey: CategoryKey,
    selectedCategoryValue: CategoryValueKey,
    selected: boolean,
    categorySection?: string,
    viewKind?: VIEW_KIND,
    searchTerm?: string,
  ): void => {
    const dispatchType =
      categoryKey === SELECT_CATEGORY_KEY.SAVED_FILTERS
        ? ExploreActionKind.ApplySavedFilter
        : ExploreActionKind.UpdateFilter;

    exploreDispatch({
      payload: {
        categoryKey,
        selected,
        selectedValue: selectedCategoryValue,
        viewKind,
      },
      type: dispatchType,
    });

    trackingConfig?.trackFilterApplied?.({
      category: categoryKey,
      fromSearchAll,
      searchTerm: searchTerm ?? "",
      section: categorySection ?? "",
      selected,
      value: selectedCategoryValue,
    });

    // Execute GTM tracking.
    if (selected) {
      track(EVENT_NAME.FILTER_SELECTED, {
        [EVENT_PARAM.FILTER_NAME]: categoryKey,
        [EVENT_PARAM.FILTER_VALUE]: String(selectedCategoryValue),
      });
    }
  };

  /**
   * Dispatch a SelectedEntityType action when entityListType changes.
   */
  useEffect(() => {
    if (entityListType) {
      exploreDispatch({
        payload: entityListType,
        type: ExploreActionKind.SelectEntityType,
      });
      track(EVENT_NAME.ENTITY_SELECTED, {
        [EVENT_PARAM.ENTITY_NAME]: entityListType,
      });
    }
  }, [entityListType, exploreDispatch]);

  return (
    <DrawerProvider>
      <DataSelector data={data} entityListType={entityListType} />
      <EntityViewContext.Provider value={{ onChange, viewMode, viewStatus }}>
        <TableSelector entityListType={entityListType}>
          {({ table }): JSX.Element => (
            <Fragment>
              {categoryViews && !!categoryViews.length && (
                <Sidebar label={ARIA_LABEL.SIDEBAR}>
                  <StyledBox>
                    <ToggleButtonGroup />
                  </StyledBox>
                  <StyledStack>
                    <StyledGrid data-testid={TEST_IDS.FILTER_CONTROLS}>
                      <SidebarLabel label={"Filters"} />
                      <Stack direction="row" sx={{ gap: 4 }}>
                        <ClearAllFilters />
                        <FilterSort
                          enabled={filterSortEnabled}
                          filterSort={filterSort}
                          onFilterSortChange={onFilterSortChange}
                        />
                      </Stack>
                    </StyledGrid>
                    <SearchAllFilters
                      categoryViews={categoryViews}
                      onFilter={onFilterChange.bind(null, true)}
                      surfaceType={
                        mdDown
                          ? SURFACE_TYPE.POPPER_DRAWER
                          : SURFACE_TYPE.POPPER_MENU
                      }
                    />
                  </StyledStack>
                  <Filters
                    categoryFilters={categoryFilters}
                    onFilter={onFilterChange.bind(null, false)}
                    surfaceType={
                      mdDown ? SURFACE_TYPE.DRAWER : SURFACE_TYPE.MENU
                    }
                    trackFilterOpened={trackingConfig?.trackFilterOpened}
                  />
                </Sidebar>
              )}
              <IndexView
                className={props.className}
                categoryFilters={categoryFilters}
                entityName={label}
                // Until the explore state's tab is the page's entity list, the table has no rows: show it as loading.
                loading={loading || entityListType !== tabValue}
                table={table}
              />
            </Fragment>
          )}
        </TableSelector>
      </EntityViewContext.Provider>
    </DrawerProvider>
  );
};

/**
 * Builds the category views into category views grouped by the given category group configuration.
 * @param categoryViews - View models of categories to display.
 * @param categoryGroups - Category groups.
 * @returns category filters.
 */
function buildCategoryFilters(
  categoryViews: CategoryView[],
  categoryGroups?: CategoryGroup[],
): CategoryFilter[] {
  if (!categoryGroups) {
    return [{ categoryViews }];
  }
  return categoryGroups.reduce((accGroups, { categoryConfigs, label }) => {
    // Grab the category views for the configured grouped categories.
    const views = categoryConfigs.reduce((accViews, { key: categoryKey }) => {
      const categoryView = categoryViews.find(({ key }) => key === categoryKey);
      if (categoryView) {
        accViews.push(categoryView);
      }
      return accViews;
    }, [] as CategoryView[]);
    if (views.length > 0) {
      accGroups.push({ categoryViews: views, label });
    }
    return accGroups;
  }, [] as CategoryFilter[]);
}
