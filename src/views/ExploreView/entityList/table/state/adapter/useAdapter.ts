import {
  ColumnSort,
  functionalUpdate,
  RowData,
  RowSelectionState,
  Updater,
} from "@tanstack/react-table";
import { useCallback, useMemo } from "react";
import { track } from "../../../../../../common/analytics/analytics";
import {
  EVENT_NAME,
  EVENT_PARAM,
  SORT_DIRECTION,
} from "../../../../../../common/analytics/entities";
import { getTableStatePagination } from "../../../../../../components/Table/common/utils";
import type { RowPreviewState } from "../../../../../../components/Table/features/RowPreview/entities";
import { useConfig } from "../../../../../../hooks/useConfig";
import { useExploreState } from "../../../../../../hooks/useExploreState";
import { ExploreActionKind } from "../../../../../../providers/exploreState";
import type { UseAdapter } from "./types";
import { buildColumnDefs, getData } from "./utils";

/**
 * Explore state adapter for an entity list table: supplies the current entity's columns and row identifier, and the
 * explore state's rows and page count, and the page's entity list's table state, and sends sorting, row preview and row
 * selection changes to the explore state. Until the explore state's tab is the page's entity list, it supplies no rows,
 * so the table never builds rows, or looks up columns, from the previous entity's data.
 * @param entityListType - Entity list type of the explore page.
 * @returns Explore state table options.
 */
export const useAdapter = <T extends RowData>(
  entityListType: string,
): UseAdapter<T> => {
  const { entityConfig } = useConfig();
  const { exploreDispatch, exploreState } = useExploreState();
  const { entityPageState, listItems, paginationState, rowPreview, tabValue } =
    exploreState;
  const { getId: getRowId, list } = entityConfig;
  // The page's entity list's state, which matches its columns, even before the explore state's tab catches up.
  const { columnVisibility, grouping, rowSelection, sorting } =
    entityPageState[entityListType];
  const { currentPage, pageSize, rows: pageCount } = paginationState;

  const columns = useMemo(
    () => buildColumnDefs<T>(list.columns),
    [list.columns],
  );

  const pagination = useMemo(
    () => getTableStatePagination(currentPage - 1, pageSize),
    [currentPage, pageSize],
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
      columns,
      data: getData<T>(entityListType, listItems, tabValue),
      getRowId,
      onRowPreviewChange,
      onRowSelectionChange,
      onSortingChange,
      pageCount,
      state: {
        columnVisibility,
        grouping,
        pagination,
        rowPreview,
        rowSelection,
        sorting,
      },
    },
  };
};
