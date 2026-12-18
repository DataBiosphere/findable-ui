import { RowData, useReactTable } from "@tanstack/react-table";
import { isClientFilteringEnabled } from "../../../../../components/Table/common/utils";
import { EXPLORE_MODE } from "../../../../../hooks/useExploreMode/types";
import { useExploreMode } from "../../../../../hooks/useExploreMode/useExploreMode";
import { useAdapter as useClientFilterAdapter } from "../strategies/CSFetchCSFilter/adapter/useAdapter";
import { useClientFiltering } from "../strategies/CSFetchCSFilter/adapter/useClientFiltering";
import { useAdapter as useServerFilterAdapter } from "../strategies/SSFetchSSFilter/adapter/useAdapter";
import type { EntityListTable } from "../types";

/**
 * Builds the entity list table: one TanStack table for every entity and explore mode, with the table options of the
 * current explore mode's strategy. A switch to another entity, or to another explore mode, changes the table's options,
 * not the table.
 * @typeParam T - Entity type.
 * @param entityListType - Entity list type of the explore page.
 * @returns The entity list table.
 */
export const useAdapter = <T extends RowData>(
  entityListType: string,
): EntityListTable<T> => {
  const exploreMode = useExploreMode();
  const { tableOptions: clientFilterTableOptions } =
    useClientFilterAdapter<T>(entityListType);
  const { tableOptions: serverFilterTableOptions } =
    useServerFilterAdapter<T>(entityListType);

  const table = useReactTable<T>(
    {
      [EXPLORE_MODE.CS_FETCH_CS_FILTERING]: clientFilterTableOptions,
      [EXPLORE_MODE.SS_FETCH_CS_FILTERING]: clientFilterTableOptions,
      [EXPLORE_MODE.SS_FETCH_SS_FILTERING]: serverFilterTableOptions,
    }[exploreMode],
  );

  useClientFiltering(
    table,
    entityListType,
    isClientFilteringEnabled(exploreMode),
  );

  return { table };
};
