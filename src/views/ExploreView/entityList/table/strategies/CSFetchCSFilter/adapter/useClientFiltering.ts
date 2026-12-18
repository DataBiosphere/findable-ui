import type { RowData, Table } from "@tanstack/react-table";
import { useEffect } from "react";
import { useExploreState } from "../../../../../../../hooks/useExploreState";
import { ExploreActionKind } from "../../../../../../../providers/exploreState";
import { buildExploreResponse, getColumnFilters } from "./utils";

/**
 * Connects a table of the client-side filter strategies to the explore state. The table filters its own rows: it takes
 * its column filters from the explore state, and sends the explore state its rows, row count and filter categories.
 * Does nothing while `enabled` is false.
 * @typeParam T - Entity type.
 * @param table - TanStack table instance.
 * @param entityListType - Entity list type of the explore page.
 * @param enabled - Whether the table uses a client-side filter strategy.
 */
export const useClientFiltering = <T extends RowData>(
  table: Table<T>,
  entityListType: string,
  enabled: boolean,
): void => {
  const { exploreDispatch, exploreState } = useExploreState();
  const { filterState, listItems, tabValue } = exploreState;

  const allColumns = table.getAllColumns();
  const { columnFilters } = table.getState();
  const { rows } = table.getRowModel();

  // Sets the table's column filters from the explore state's filters.
  useEffect(() => {
    if (!enabled) return;
    table.setColumnFilters(getColumnFilters(filterState));
  }, [enabled, filterState, table]);

  // Sends the table's rows, row count and filter categories to the explore state, for the current tab only.
  useEffect(() => {
    if (!enabled) return;
    if (entityListType !== tabValue) return;
    if (!listItems || listItems.length === 0) return;
    exploreDispatch({
      payload: buildExploreResponse(allColumns, columnFilters, listItems, rows),
      type: ExploreActionKind.ProcessExploreResponse,
    });
  }, [
    allColumns,
    columnFilters,
    enabled,
    entityListType,
    exploreDispatch,
    listItems,
    rows,
    tabValue,
  ]);
};
