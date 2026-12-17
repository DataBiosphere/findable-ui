import {
  ColumnSort,
  ExpandedState,
  functionalUpdate,
  GroupingState,
  RowData,
  RowSelectionState,
  Updater,
  VisibilityState,
} from "@tanstack/react-table";
import { useCallback, useEffect, useMemo } from "react";
import { track } from "../../../../../../common/analytics/analytics";
import {
  EVENT_NAME,
  EVENT_PARAM,
  SORT_DIRECTION,
} from "../../../../../../common/analytics/entities";
import { getTableStatePagination } from "../../../../../../components/Table/common/utils";
import type { RowDisclosureState } from "../../../../../../components/Table/features/RowDisclosure/types";
import type { RowPreviewState } from "../../../../../../components/Table/features/RowPreview/entities";
import {
  BREAKPOINT_FN_NAME,
  useBreakpointHelper,
} from "../../../../../../hooks/useBreakpointHelper";
import { useExploreState } from "../../../../../../hooks/useExploreState";
import { ExploreActionKind } from "../../../../../../providers/exploreState";
import { resetExpanded } from "../../../../../../providers/exploreState/actions/resetExpanded/dispatch";
import { resetVisibility } from "../../../../../../providers/exploreState/actions/resetVisibility/dispatch";
import { updateExpanded } from "../../../../../../providers/exploreState/actions/updateExpanded/dispatch";
import { updateGrouping } from "../../../../../../providers/exploreState/actions/updateGrouping/dispatch";
import { updateRowDisclosure } from "../../../../../../providers/exploreState/actions/updateRowDisclosure/dispatch";
import { updateVisibility } from "../../../../../../providers/exploreState/actions/updateVisibility/dispatch";
import type { UseAdapter } from "./types";

/**
 * Explore state adapter for an entity list table: supplies the page's entity list's table state, and sends column visibility, expanded rows, grouping, row disclosure, row preview, row selection and sorting changes, and column
 * visibility resets, to the explore state. A column visibility reset restores the current entity's initial column
 * visibility in the explore state. When the layout changes between mobile cards and desktop rows, every entity's
 * expanded rows reset: all collapsed on mobile, each entity's initial expanded rows on desktop.
 * @param entityListType - Entity list type of the explore page.
 * @returns Explore state table options.
 */
export const useAdapter = <T extends RowData>(
  entityListType: string,
): UseAdapter<T> => {
  const { exploreDispatch, exploreState } = useExploreState();
  const { entityPageState, paginationState, rowPreview, tabValue } =
    exploreState;
  // The page's entity list's state, which matches its columns, even before the explore state's tab catches up.
  const {
    columnVisibility,
    expanded,
    grouping,
    rowDisclosure,
    rowSelection,
    sorting,
  } = entityPageState[entityListType];
  const { currentPage, pageSize } = paginationState;

  const bpDownSm = useBreakpointHelper(BREAKPOINT_FN_NAME.DOWN, "sm");

  // Resets every entity's expanded rows when the layout changes, and on load: the mobile cards start collapsed.
  useEffect(() => {
    exploreDispatch(resetExpanded({ defaultState: bpDownSm }));
  }, [bpDownSm, exploreDispatch]);

  const pagination = useMemo(
    () => getTableStatePagination(currentPage - 1, pageSize),
    [currentPage, pageSize],
  );

  const onColumnVisibilityChange = useCallback(
    (updaterOrValue: Updater<VisibilityState>): void => {
      exploreDispatch(updateVisibility({ updaterOrValue }));
    },
    [exploreDispatch],
  );

  const onColumnVisibilityReset = useCallback((): void => {
    exploreDispatch(resetVisibility());
  }, [exploreDispatch]);

  const onExpandedChange = useCallback(
    (updaterOrValue: Updater<ExpandedState>): void =>
      exploreDispatch(updateExpanded({ updaterOrValue })),
    [exploreDispatch],
  );

  const onGroupingChange = useCallback(
    (updaterOrValue: Updater<GroupingState>): void =>
      exploreDispatch(updateGrouping({ updaterOrValue })),
    [exploreDispatch],
  );

  const onRowDisclosureChange = useCallback(
    (updaterOrValue: Updater<RowDisclosureState>): void =>
      exploreDispatch(updateRowDisclosure({ entityListType, updaterOrValue })),
    [entityListType, exploreDispatch],
  );

  const onRowPreviewChange = useCallback(
    (updater: Updater<RowPreviewState>): void => {
      exploreDispatch({
        payload: functionalUpdate(updater, rowPreview),
        type: ExploreActionKind.UpdateRowPreview,
      });
    },
    [exploreDispatch, rowPreview],
  );

  const onRowSelectionChange = useCallback(
    (updater: Updater<RowSelectionState>): void => {
      exploreDispatch({
        payload: functionalUpdate(updater, rowSelection),
        type: ExploreActionKind.UpdateRowSelection,
      });
    },
    [exploreDispatch, rowSelection],
  );

  const onSortingChange = useCallback(
    (updater: Updater<ColumnSort[]>): void => {
      exploreDispatch({
        payload: functionalUpdate(updater, sorting),
        type: ExploreActionKind.UpdateSorting,
      });
      // TODO(cc) track every sorted column, and the sorting after the change: this tracks the first column of the
      // sorting before the change.
      track(EVENT_NAME.ENTITY_TABLE_SORTED, {
        [EVENT_PARAM.ENTITY_NAME]: tabValue,
        [EVENT_PARAM.COLUMN_NAME]: sorting?.[0]?.id,
        [EVENT_PARAM.SORT_DIRECTION]: sorting?.[0]?.desc
          ? SORT_DIRECTION.DESC
          : SORT_DIRECTION.ASC,
      });
    },
    [exploreDispatch, sorting, tabValue],
  );

  return {
    adapter: {
      onColumnVisibilityChange,
      onColumnVisibilityReset,
      onExpandedChange,
      onGroupingChange,
      onRowDisclosureChange,
      onRowPreviewChange,
      onRowSelectionChange,
      onSortingChange,
      state: {
        columnVisibility,
        expanded,
        grouping,
        pagination,
        rowDisclosure,
        rowPreview,
        rowSelection,
        sorting,
      },
    },
  };
};
