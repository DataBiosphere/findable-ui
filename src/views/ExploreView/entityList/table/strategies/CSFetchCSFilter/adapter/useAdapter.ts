import type { RowData } from "@tanstack/react-table";
import { useMemo } from "react";
import { useExploreState } from "../../../../../../../hooks/useExploreState";
import { useEntities } from "../../../../../hooks/UseEntities/hook";
import { useAdapter as useStateAdapter } from "../../../state/adapter/useAdapter";
import type { StrategyAdapter } from "../../../types";
import { buildColumnDefs, getData, getInitialState } from "../../utils";
import { getTableOptions } from "../tableOptions/utils";

/**
 * Returns the table options of the client-side filter strategies for the current entity: its columns and row identifier,
 * the explore state's rows and handlers, the entity's configured table options and initial state, then the explore
 * state's page count and table state.
 * @typeParam T - Entity type.
 * @param entityListType - Entity list type of the explore page.
 * @returns The strategy's table options.
 */
export const useAdapter = <T extends RowData>(
  entityListType: string,
): StrategyAdapter<T> => {
  const { exploreState } = useExploreState();
  const { listItems, paginationState, tabValue } = exploreState;
  const { getId: getRowId, list } = useEntities<T>(entityListType);
  const { columns: columnsConfig, tableOptions } = list;
  const { adapter } = useStateAdapter<T>(entityListType);
  const { state, ...handlers } = adapter;

  const columns = useMemo(
    () => buildColumnDefs<T>(columnsConfig),
    [columnsConfig],
  );

  return {
    tableOptions: getTableOptions<T>({
      columns,
      data: getData<T>(entityListType, listItems, tabValue),
      getRowId,
      ...handlers,
      ...tableOptions,
      initialState: getInitialState<T>(tableOptions),
      pageCount: paginationState.rows,
      state,
    }),
  };
};
