import { functionalUpdate, Table } from "@tanstack/react-table";
import { useState } from "react";
import { action } from "storybook/actions";
import { COLUMNS } from "./constants";
import { PartialColumn } from "./types";
import { buildColumnFilters } from "./utils";

/**
 * Story helper building a mock table over `COLUMNS`, with its column filters and global filter held in local state.
 * @param initialFilterStore - Filter values by column id to start with; defaults to none.
 * @returns The mock table.
 */
export function useMockTable(
  initialFilterStore: Record<string, unknown> = {},
): Table<unknown> {
  const [filterStore, setFilterStore] =
    useState<Record<string, unknown>>(initialFilterStore);
  const [globalFilter, setGlobalFilter] = useState<string | undefined>();

  // Builds column filters from filter store.
  const columnFilters = buildColumnFilters(filterStore);

  const makeColumn = (column: PartialColumn): PartialColumn => ({
    ...column,
    getFilterValue: () => filterStore[column.id],
    getIsFiltered: () => !!filterStore[column.id],
    setFilterValue: (updaterOrValue: unknown): unknown => {
      const next = functionalUpdate(updaterOrValue, filterStore[column.id]);
      setFilterStore({ ...filterStore, [column.id]: next });
      action("setFilterValue")(next);
      return next;
    },
  });

  // Make the columns.
  const columns = COLUMNS.map(makeColumn);

  return {
    getAllColumns: () => columns,
    getColumn: (columnId: string) => columns.find(({ id }) => id === columnId)!,
    getState: () => ({ columnFilters, globalFilter }),
    options: { enableColumnFilters: true, enableGlobalFilter: true },
    resetColumnFilters: () => setFilterStore({}),
    setGlobalFilter,
  } as Table<unknown>;
}
