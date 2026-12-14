import type { RowData } from "@tanstack/react-table";
import { useEffect } from "react";
import { useTableOptions } from "../../../../../../../components/TableCreator/options/hook";
import { useExploreState } from "../../../../../../../hooks/useExploreState";
import { ExploreActionKind } from "../../../../../../../providers/exploreState";
import { useAdapter as useStateAdapter } from "../../../state/adapter/useAdapter";
import type { EntityListTable } from "../../../types";
import { useTable } from "../table/useTable";
import { buildExploreResponse, getColumnFilters } from "./utils";

/**
 * Builds the entity list table of the client-side filter strategies, from the explore state and the current entity's
 * table options; the entity's table options take precedence. The table filters its own rows: it takes its column
 * filters from the explore state, and sends the explore state its rows, row count and filter categories.
 * @typeParam T - Entity type.
 * @param entityListType - Entity list type of the explore page.
 * @returns The entity list table.
 */
export const useAdapter = <T extends RowData>(
  entityListType: string,
): EntityListTable<T> => {
  const { exploreDispatch, exploreState } = useExploreState();
  const { filterState, listItems, tabValue } = exploreState;
  const { adapter } = useStateAdapter<T>(entityListType);
  const tableOptions = useTableOptions<T>();

  const table = useTable<T>({ ...adapter, ...tableOptions });

  const allColumns = table.getAllColumns();
  const { columnFilters } = table.getState();
  const { rows } = table.getRowModel();

  // Sets the table's column filters from the explore state's filters.
  useEffect(() => {
    table.setColumnFilters(getColumnFilters(filterState));
  }, [filterState, table]);

  // Sends the table's rows, row count and filter categories to the explore state, for the current tab only.
  useEffect(() => {
    if (entityListType !== tabValue) return;
    if (!listItems || listItems.length === 0) return;
    exploreDispatch({
      payload: buildExploreResponse(allColumns, columnFilters, listItems, rows),
      type: ExploreActionKind.ProcessExploreResponse,
    });
  }, [
    allColumns,
    columnFilters,
    entityListType,
    exploreDispatch,
    listItems,
    rows,
    tabValue,
  ]);

  return { table };
};
