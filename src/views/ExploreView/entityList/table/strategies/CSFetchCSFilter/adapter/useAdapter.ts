import type { RowData } from "@tanstack/react-table";
import { useMemo } from "react";
import { useVirtualizationScrollElement } from "../../../../../../../components/Table/hooks/UseVirtualizationScrollElement/hook";
import { useExploreState } from "../../../../../../../hooks/useExploreState";
import { useEntities } from "../../../../../hooks/UseEntities/hook";
import { useAdapter as useStateAdapter } from "../../../state/adapter/useAdapter";
import type { StrategyAdapter } from "../../../types";
import { buildColumnDefs, getData } from "../../utils";
import { getTableOptions } from "../tableOptions/utils";

/**
 * Returns the table options of the client-side filter strategies for the current entity, each later group overriding the earlier ones:
 * its columns and row identifier, the explore state's rows and handlers, the entity's configured table options, the explore
 * state's page count and table state, then the scroll element its rows virtualize against. The scroll element comes last, so an
 * entity's options can't change it: it is the page where the browser supports scroll-driven animations, and the table's own
 * scroll box otherwise, matching the explore layout, which switches the same way in CSS.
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
  const virtualizationScrollElement = useVirtualizationScrollElement();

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
      pageCount: paginationState.rows,
      state,
      // Set after the entity's options, so an entity can't change it: the explore layout's CSS scrolls the page or the table's
      // own box as the browser supports, and the rows must virtualize against the element that scrolls.
      virtualizationScrollElement,
    }),
  };
};
