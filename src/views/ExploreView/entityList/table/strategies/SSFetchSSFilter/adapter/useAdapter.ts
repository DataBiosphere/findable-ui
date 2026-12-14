import type { RowData } from "@tanstack/react-table";
import { useTableOptions } from "../../../../../../../components/TableCreator/options/hook";
import { useAdapter as useStateAdapter } from "../../../state/adapter/useAdapter";
import type { EntityListTable } from "../../../types";
import { useTable } from "../table/useTable";

/**
 * Builds the entity list table of the server-side filter strategy, from the explore state and the current entity's
 * table options. The entity's table options take precedence.
 * @typeParam T - Entity type.
 * @param entityListType - Entity list type of the explore page.
 * @returns The entity list table.
 */
export const useAdapter = <T extends RowData>(
  entityListType: string,
): EntityListTable<T> => {
  const { adapter } = useStateAdapter<T>(entityListType);
  const tableOptions = useTableOptions<T>();

  const table = useTable<T>({ ...adapter, ...tableOptions });

  return { table };
};
