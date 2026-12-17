import { RowSelectionState } from "@tanstack/react-table";
import {
  createContext,
  Dispatch,
  JSX,
  ReactNode,
  useMemo,
  useReducer,
  useState,
} from "react";
import { CategoryView } from "../common/categories/views/types";
import { SelectedFilter } from "../common/entities";
import { FILTER_SORT } from "../common/filters/sort/config/types";
import { RowPreviewState } from "../components/Table/features/RowPreview/entities";
import { CategoryGroup, SiteConfig } from "../config/entities";
import { META_COMMAND } from "../hooks/stateSyncManager/hooks/UseMetaCommands/types";
import {
  buildCategoryViews,
  buildNextFilterState,
} from "../hooks/useCategoryFilter";
import { useConfig } from "../hooks/useConfig";
import { useURLFilterParams } from "../hooks/useURLFilterParams/hook";
import { clearMetaAction } from "./exploreState/actions/clearMeta/action";
import { ClearMetaAction } from "./exploreState/actions/clearMeta/types";
import { resetExpandedAction } from "./exploreState/actions/resetExpanded/action";
import { ResetExpandedAction } from "./exploreState/actions/resetExpanded/types";
import { resetColumnVisibilityAction } from "./exploreState/actions/resetVisibility/action";
import { ResetColumnVisibilityAction } from "./exploreState/actions/resetVisibility/types";
import { stateToUrlAction } from "./exploreState/actions/stateToUrl/action";
import { StateToUrlAction } from "./exploreState/actions/stateToUrl/types";
import { updateExpandedAction } from "./exploreState/actions/updateExpanded/action";
import { UpdateExpandedAction } from "./exploreState/actions/updateExpanded/types";
import { updateFilterSortAction } from "./exploreState/actions/updateFilterSort/action";
import { UpdateFilterSortAction } from "./exploreState/actions/updateFilterSort/types";
import { updateGroupingAction } from "./exploreState/actions/updateGrouping/action";
import { UpdateGroupingAction } from "./exploreState/actions/updateGrouping/types";
import { updateRowDisclosureAction } from "./exploreState/actions/updateRowDisclosure/action";
import { UpdateRowDisclosureAction } from "./exploreState/actions/updateRowDisclosure/types";
import { updateColumnVisibilityAction } from "./exploreState/actions/updateVisibility/action";
import { UpdateColumnVisibilityAction } from "./exploreState/actions/updateVisibility/types";
import { urlToStateAction } from "./exploreState/actions/urlToState/action";
import { UrlToStateAction } from "./exploreState/actions/urlToState/types";
import {
  EntityPageStateMapper,
  EntityStateByCategoryGroupConfigKey,
  ListItem,
  Meta,
} from "./exploreState/entities";
import { buildNextEntities } from "./exploreState/entities/state";
import { EntitiesContext } from "./exploreState/entities/types";
import {
  DEFAULT_PAGINATION_STATE,
  INITIAL_STATE,
} from "./exploreState/initializer/constants";
import { initReducerArguments } from "./exploreState/initializer/utils";
import {
  ApplySavedFilterPayload,
  PaginateTablePayload,
  PatchExploreResponsePayload,
  ProcessExploreResponsePayload,
  ResetExploreResponsePayload,
  UpdateEntityFiltersPayload,
  UpdateEntityViewAccessPayload,
  UpdateFilterPayload,
  UpdateRowPreviewPayload,
  UpdateRowSelectionPayload,
  UpdateSortingPayload,
} from "./exploreState/payloads/entities";
import {
  buildEntityStateSavedFilterState,
  buildNextSavedFilterState,
  closeRowPreview,
  getEntityCategoryGroupConfigKey,
  getEntityState,
  getEntityStateSavedProperty,
  getFilterCount,
  paginate,
  patchEntityListItems,
  resetPage,
  updateEntityPageState,
  updateEntityPageStateWithCommonCategoryGroupConfigKey,
  updateEntityStateByCategoryGroupConfigKey,
  updateSelectColumnVisibility,
} from "./exploreState/utils";

/**
 * Explore context.
 */
export interface ExploreContext {
  config: SiteConfig;
  entityList: string;
}

/**
 * Explore state.
 */
export type ExploreState = {
  categoryGroups?: CategoryGroup[];
  categoryViews: CategoryView[];
  entities: EntitiesContext;
  entityPageState: EntityPageStateMapper;
  entityStateByCategoryGroupConfigKey: EntityStateByCategoryGroupConfigKey;
  filterCount: number;
  filterSort: FILTER_SORT;
  filterState: SelectedFilter[];
  listItems: ListItems;
  loading: boolean;
  meta: Meta | null;
  paginationState: PaginationState;
  rowPreview: RowPreviewState;
  tabValue: string;
};

/**
 * Model of explore state context.
 */
export interface ExploreStateContextProps {
  exploreDispatch: Dispatch<ExploreAction>;
  exploreState: ExploreState;
}

/**
 * List items.
 */
export type ListItems = ListItem[] | undefined;

/**
 * Pagination index.
 */
export interface PaginationIndex {
  /** Azul's next or previous pagination link, requested exactly as given. */
  url: string;
}

/**
 * Pagination response.
 */
export interface PaginationResponse {
  nextIndex: PaginationIndex | null;
  pages: number;
  pageSize: number;
  previousIndex: PaginationIndex | null;
  rows: number;
}

/**
 * Pagination state.
 */
export interface PaginationState {
  currentPage: number;
  index: PaginationIndex | null;
  nextIndex: PaginationIndex | null;
  pages: number;
  pageSize: number;
  previousIndex: PaginationIndex | null;
  rows: number;
}

/**
 * Explore state context for storing and using filter-related and explore state.
 */
export const ExploreStateContext = createContext<ExploreStateContextProps>({
  /**
   * The defaultValue argument is only used when a component does not have a matching Provider
   * above it in the tree. This default value can be helpful for testing components
   * in isolation without wrapping them. Note: passing undefined as a Provider value
   * does not cause consuming components to use defaultValue.
   * So basically the default value is not used...
   */
  exploreDispatch: () => {},
  exploreState: INITIAL_STATE,
});

/**
 * Explore state provider for consuming components to subscribe to changes in filter-related and explore-related state.
 * @param props - Component inputs.
 * @param props.children - Set of children components that can possibly consume the query provider.
 * @param props.entityListType - type of list to display
 * @returns Provider element to be used by consumers to both update explore state and subscribe to changes in explore state.
 */
export function ExploreStateProvider({
  children,
  entityListType,
}: {
  children: ReactNode | ReactNode[];
  entityListType: string;
}): JSX.Element {
  const { config, defaultEntityListType } = useConfig();
  const { decodedFilterParam } = useURLFilterParams();
  const entityList = entityListType || defaultEntityListType;
  const [initializerArg] = useState(() =>
    initReducerArguments(config, entityList, decodedFilterParam),
  );

  const [exploreState, exploreDispatch] = useReducer(
    (s: ExploreState, a: ExploreAction) =>
      exploreReducer(s, a, {
        config,
        entityList,
      }),
    initializerArg,
  );

  // does this help? https://hswolff.com/blog/how-to-usecontext-with-usereducer/
  const exploreContextValue = useMemo(() => {
    return { exploreDispatch, exploreState };
  }, [exploreDispatch, exploreState]);

  return (
    <ExploreStateContext.Provider value={exploreContextValue}>
      {children}
    </ExploreStateContext.Provider>
  );
}

/**
 * Explore action kind.
 */
export enum ExploreActionKind {
  ApplySavedFilter = "APPLY_SAVED_FILTER",
  ClearFilters = "CLEAR_FILTERS",
  ClearMeta = "CLEAR_META",
  PaginateTable = "PAGINATE_TABLE",
  PatchExploreResponse = "PATCH_EXPLORE_RESPONSE",
  ProcessExploreResponse = "PROCESS_EXPLORE_RESPONSE",
  ResetColumnVisibility = "RESET_COLUMN_VISIBILITY",
  ResetExpanded = "RESET_EXPANDED",
  ResetExploreResponse = "RESET_EXPLORE_RESPONSE",
  ResetState = "RESET_STATE",
  SelectEntityType = "SELECT_ENTITY_TYPE",
  StateToUrl = "STATE_TO_URL",
  UpdateColumnVisibility = "UPDATE_COLUMN_VISIBILITY",
  UpdateEntityFilters = "UPDATE_ENTITY_FILTERS",
  UpdateEntityViewAccess = "UPDATE_ENTITY_VIEW_ACCESS",
  UpdateExpanded = "UPDATE_EXPANDED",
  UpdateFilter = "UPDATE_FILTER",
  UpdateFilterSort = "UPDATE_FILTER_SORT",
  UpdateGrouping = "UPDATE_GROUPING",
  UpdateRowDisclosure = "UPDATE_ROW_DISCLOSURE",
  UpdateRowPreview = "UPDATE_ROW_PREVIEW",
  UpdateRowSelection = "UPDATE_ROW_SELECTION",
  UpdateSorting = "UPDATE_SORTING",
  UrlToState = "URL_TO_STATE",
}

/**
 * Explore action.
 */
export type ExploreAction =
  | ApplySavedFilterAction
  | ClearFiltersAction
  | ClearMetaAction
  | PaginateTableAction
  | PatchExploreResponseAction
  | ProcessExploreResponseAction
  | ResetExploreResponseAction
  | ResetStateAction
  | SelectEntityTypeAction
  | StateToUrlAction
  | ResetColumnVisibilityAction
  | ResetExpandedAction
  | UpdateColumnVisibilityAction
  | UpdateEntityFiltersAction
  | UpdateEntityViewAccessAction
  | UpdateExpandedAction
  | UpdateFilterAction
  | UpdateFilterSortAction
  | UpdateGroupingAction
  | UpdateRowDisclosureAction
  | UpdateRowPreviewAction
  | UpdateRowSelectionAction
  | UpdateSortingAction
  | UrlToStateAction;

/**
 * Apply saved filter action.
 */
type ApplySavedFilterAction = {
  payload: ApplySavedFilterPayload;
  type: ExploreActionKind.ApplySavedFilter;
};

/**
 * Clear filters action.
 */
type ClearFiltersAction = {
  payload: undefined;
  type: ExploreActionKind.ClearFilters;
};

/**
 * Paginate table action.
 */
type PaginateTableAction = {
  payload: PaginateTablePayload;
  type: ExploreActionKind.PaginateTable;
};

/**
 * Patch explore response action.
 */
type PatchExploreResponseAction = {
  payload: PatchExploreResponsePayload;
  type: ExploreActionKind.PatchExploreResponse;
};

/**
 * Process explore response action.
 */
type ProcessExploreResponseAction = {
  payload: ProcessExploreResponsePayload;
  type: ExploreActionKind.ProcessExploreResponse;
};

/**
 * Reset explore response action.
 */
type ResetExploreResponseAction = {
  payload: ResetExploreResponsePayload;
  type: ExploreActionKind.ResetExploreResponse;
};

/**
 * Reset state type action.
 */
type ResetStateAction = {
  payload: string;
  type: ExploreActionKind.ResetState;
};

/**
 * Select entity type action.
 */
type SelectEntityTypeAction = {
  payload: string;
  type: ExploreActionKind.SelectEntityType;
};

/**
 * Update entity filters action.
 */
type UpdateEntityFiltersAction = {
  payload: UpdateEntityFiltersPayload;
  type: ExploreActionKind.UpdateEntityFilters;
};

/**
 * Update entity view access action.
 */
type UpdateEntityViewAccessAction = {
  payload: UpdateEntityViewAccessPayload;
  type: ExploreActionKind.UpdateEntityViewAccess;
};

/**
 * Update filter action.
 */
type UpdateFilterAction = {
  payload: UpdateFilterPayload;
  type: ExploreActionKind.UpdateFilter;
};

/**
 * Update row preview action.
 */
export type UpdateRowPreviewAction = {
  payload: UpdateRowPreviewPayload;
  type: ExploreActionKind.UpdateRowPreview;
};

/**
 * Update row selection action.
 */
type UpdateRowSelectionAction = {
  payload: UpdateRowSelectionPayload;
  type: ExploreActionKind.UpdateRowSelection;
};

/**
 * Update sorting action.
 */
export type UpdateSortingAction = {
  payload: UpdateSortingPayload;
  type: ExploreActionKind.UpdateSorting;
};

/**
 * Explore reducer.
 * @param state - Explore state.
 * @param action - Reducer action.
 * @param exploreContext - Explore context.
 * @returns updated explore state.
 */
function exploreReducer(
  state: ExploreState,
  action: ExploreAction,
  exploreContext: ExploreContext,
): ExploreState {
  const { payload, type } = action;
  const { config, entityList } = exploreContext;

  switch (type) {
    /**
     * Apply saved filter
     **/
    case ExploreActionKind.ApplySavedFilter: {
      const filterState = buildNextSavedFilterState(
        state,
        payload.selectedValue,
        payload.selected,
      );
      const rowPreview = closeRowPreview(state.rowPreview);
      const rowSelection: RowSelectionState = {};
      const savedFilterState = buildEntityStateSavedFilterState(
        payload.categoryKey,
        payload.selectedValue,
        payload.selected,
      );
      const savedGrouping = getEntityStateSavedProperty(
        state,
        payload.selectedValue,
        payload.selected,
        "grouping",
      );
      const savedSorting = getEntityStateSavedProperty(
        state,
        payload.selectedValue,
        payload.selected,
        "sorting",
      );
      const grouping = savedGrouping || []; // Reset grouping to default if saved grouping is not available.
      const sorting = savedSorting || []; // Reset sorting to default if saved sorting is not available.
      updateEntityStateByCategoryGroupConfigKey(state, {
        filterState,
        savedFilterState,
      });
      return {
        ...state,
        entities: buildNextEntities(state, state.tabValue, { filterState }),
        entityPageState: updateEntityPageStateWithCommonCategoryGroupConfigKey(
          state,
          { grouping, rowPreview, rowSelection, sorting },
        ),
        filterCount: getFilterCount(filterState, state.categoryGroups),
        filterState,
        meta: { command: META_COMMAND.STATE_TO_URL_PUSH },
        paginationState: resetPage(state.paginationState),
        rowPreview,
      };
    }
    /**
     * Clear all filters
     **/
    case ExploreActionKind.ClearFilters: {
      const filterCount = 0;
      const filterState: SelectedFilter[] = [];
      const rowPreview = closeRowPreview(state.rowPreview);
      const rowSelection: RowSelectionState = {};
      const savedFilterState: SelectedFilter[] = [];
      updateEntityStateByCategoryGroupConfigKey(state, {
        filterState,
        savedFilterState,
      });
      return {
        ...state,
        entities: buildNextEntities(state, state.tabValue, { filterState }),
        entityPageState: updateEntityPageStateWithCommonCategoryGroupConfigKey(
          state,
          { rowPreview, rowSelection },
        ),
        filterCount,
        filterState,
        meta: { command: META_COMMAND.STATE_TO_URL_PUSH },
        paginationState: resetPage(state.paginationState),
        rowPreview,
      };
    }
    /**
     * Clear meta
     */
    case ExploreActionKind.ClearMeta: {
      return clearMetaAction(state, payload);
    }
    /**
     * Paginate table
     **/
    case ExploreActionKind.PaginateTable: {
      const nextPaginationState = paginate(state, payload);
      if (!nextPaginationState) return state;
      const rowPreview = closeRowPreview(state.rowPreview);
      return {
        ...state,
        entityPageState: updateEntityPageState(
          state.tabValue,
          state.entityPageState,
          { rowPreview },
        ),
        paginationState: nextPaginationState,
        rowPreview,
      };
    }
    /**
     * Patch explore response
     */
    case ExploreActionKind.PatchExploreResponse: {
      return {
        ...state,
        entityPageState: updateEntityPageState(
          state.tabValue,
          state.entityPageState,
          { rowSelection: {} },
        ),
        listItems: patchEntityListItems(
          state.listItems,
          payload.updatedListItems,
          payload.listItemKey,
        ),
      };
    }
    /**
     * Process explore response
     **/
    case ExploreActionKind.ProcessExploreResponse: {
      const entityPageState = state.entityPageState[state.tabValue];
      const entityState = getEntityState(state);
      const nextCategoryViews = payload.selectCategories
        ? buildCategoryViews(
            [
              ...payload.selectCategories,
              ...entityState.savedSelectCategories, // "savedFilter" select categories are built from config at reducer initialization.
            ],
            entityState.categoryConfigs,
            [...state.filterState, ...entityState.savedFilterState],
            state.filterSort,
            config.filterSort?.compare,
          )
        : state.categoryViews;
      const rowPreview = entityPageState.rowPreview;
      updateEntityStateByCategoryGroupConfigKey(state, {
        categoryViews: nextCategoryViews,
      });
      return {
        ...state,
        categoryViews: nextCategoryViews,
        listItems: payload.loading ? [] : payload.listItems,
        loading: payload.loading,
        paginationState: {
          ...state.paginationState,
          ...payload.paginationResponse,
        },
        rowPreview,
      };
    }
    /**
     * Reset explore response.
     **/
    case ExploreActionKind.ResetExploreResponse: {
      return {
        ...state,
        listItems: [],
        loading: true,
        paginationState: DEFAULT_PAGINATION_STATE,
      };
    }
    /**
     * Reset the current state to the initial
     */
    case ExploreActionKind.ResetState: {
      return initReducerArguments(config, entityList, "");
    }
    /**
     * Select entity type
     **/
    case ExploreActionKind.SelectEntityType: {
      if (payload === state.tabValue) {
        return state;
      }
      const entityState = getEntityState(
        state,
        getEntityCategoryGroupConfigKey(payload, state.entityPageState),
      );
      const rowPreview = closeRowPreview(state.rowPreview); // Close row preview, without updating the entity page state row preview.
      return {
        ...state,
        categoryGroups: entityState.categoryGroups,
        categoryViews: entityState.categoryViews,
        filterCount: getFilterCount(
          entityState.filterState,
          entityState.categoryGroups,
        ),
        filterState: entityState.filterState,
        listItems: [],
        loading: true,
        paginationState: { ...resetPage(state.paginationState), rows: 0 },
        rowPreview,
        tabValue: payload,
      };
    }
    /**
     * State >> URL sync
     */
    case ExploreActionKind.StateToUrl: {
      return stateToUrlAction(state, payload);
    }
    /**
     * Update column visibility
     **/
    case ExploreActionKind.UpdateColumnVisibility: {
      return updateColumnVisibilityAction(state, payload);
    }
    /**
     * Reset column visibility
     **/
    case ExploreActionKind.ResetColumnVisibility: {
      return resetColumnVisibilityAction(state, config);
    }
    /**
     * Reset expanded
     **/
    case ExploreActionKind.ResetExpanded: {
      return resetExpandedAction(state, payload, config);
    }
    /**
     * Update entity filters.
     * Updates state for the given entity and entities with the same category group config key, prior to navigation to the entity.
     * Actions for the given entity and entities with the same category group config key:
     * - updates filter state,
     * - clears saved filter state,
     * - resets row selection, and
     * - closes row preview.
     * Actions for the current entity:
     * - closes row preview, without updating the entity page state row preview.
     */
    case ExploreActionKind.UpdateEntityFilters: {
      const {
        entityListType,
        filters: filterState,
        grouping = [],
        sorting = [],
      } = payload;
      const categoryGroupConfigKey = getEntityCategoryGroupConfigKey(
        entityListType,
        state.entityPageState,
      );
      const rowPreview = closeRowPreview(
        state.entityPageState[entityListType].rowPreview,
      );
      const rowSelection: RowSelectionState = {};
      const savedFilterState: SelectedFilter[] = [];
      updateEntityStateByCategoryGroupConfigKey(
        state,
        {
          filterState,
          savedFilterState,
        },
        categoryGroupConfigKey,
      );
      return {
        ...state,
        entities: buildNextEntities(state, entityListType, { filterState }),
        entityPageState: updateEntityPageStateWithCommonCategoryGroupConfigKey(
          state,
          { grouping, rowPreview, rowSelection, sorting },
          categoryGroupConfigKey,
        ),
        rowPreview: closeRowPreview(state.rowPreview),
        ...(payload.entityListType === state.tabValue
          ? {
              filterCount: getFilterCount(filterState, state.categoryGroups),
              filterState,
              paginationState: { ...resetPage(state.paginationState), rows: 0 },
            }
          : {}),
      };
    }
    /**
     * Update entity view access
     **/
    case ExploreActionKind.UpdateEntityViewAccess: {
      return {
        ...state,
        entityPageState: updateSelectColumnVisibility(state, payload.canEdit),
      };
    }
    /**
     * Update filter
     **/
    case ExploreActionKind.UpdateFilter: {
      const filterState = buildNextFilterState(
        state.filterState,
        payload.categoryKey,
        payload.selectedValue,
        payload.selected,
        payload.viewKind,
      );
      const rowPreview = closeRowPreview(state.rowPreview);
      const rowSelection: RowSelectionState = {};
      const savedFilterState: SelectedFilter[] = []; // Clear saved filter state.
      updateEntityStateByCategoryGroupConfigKey(state, {
        filterState,
        savedFilterState,
      });
      return {
        ...state,
        entities: buildNextEntities(state, state.tabValue, { filterState }),
        entityPageState: updateEntityPageStateWithCommonCategoryGroupConfigKey(
          state,
          { rowPreview, rowSelection },
        ),
        filterCount: getFilterCount(filterState, state.categoryGroups),
        filterState,
        meta: { command: META_COMMAND.STATE_TO_URL_PUSH },
        paginationState: resetPage(state.paginationState),
        rowPreview,
      };
    }
    /**
     * Update filter sort
     */
    case ExploreActionKind.UpdateFilterSort: {
      return updateFilterSortAction(state, payload, config.filterSort?.compare);
    }
    /**
     * Update expanded
     **/
    case ExploreActionKind.UpdateExpanded: {
      return updateExpandedAction(state, payload);
    }
    /**
     * Update grouping
     **/
    case ExploreActionKind.UpdateGrouping: {
      return updateGroupingAction(state, payload);
    }
    /**
     * Update row disclosure
     **/
    case ExploreActionKind.UpdateRowDisclosure: {
      return updateRowDisclosureAction(state, payload);
    }
    /**
     * Update row preview
     */
    case ExploreActionKind.UpdateRowPreview: {
      const rowPreview = payload;
      return {
        ...state,
        entityPageState: updateEntityPageState(
          state.tabValue,
          state.entityPageState,
          { rowPreview },
        ),
        rowPreview,
      };
    }
    /**
     * Update row selection
     */
    case ExploreActionKind.UpdateRowSelection: {
      const rowSelection = payload;
      return {
        ...state,
        entityPageState: updateEntityPageState(
          state.tabValue,
          state.entityPageState,
          { rowSelection },
        ),
      };
    }
    /**
     * Update sorting
     **/
    case ExploreActionKind.UpdateSorting: {
      const rowPreview = closeRowPreview(state.rowPreview);
      const sorting = payload;
      return {
        ...state,
        entityPageState: updateEntityPageState(
          state.tabValue,
          state.entityPageState,
          { rowPreview, sorting },
        ),
        paginationState: resetPage(state.paginationState),
        rowPreview,
      };
    }
    /**
     * URL >> state sync.
     */
    case ExploreActionKind.UrlToState: {
      return urlToStateAction(state, payload);
    }
    default:
      return state;
  }
}
