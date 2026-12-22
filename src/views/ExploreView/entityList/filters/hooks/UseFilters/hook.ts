import type { RowData, Table } from "@tanstack/react-table";
import { useMemo } from "react";
import { useExploreState } from "../../../../../../hooks/useExploreState";
import type { EntityListFilters } from "../../types";
import { buildEntityListFilters } from "./utils";

/**
 * Returns the entity list's filters, from the explore state's category views and category groups, and the table's fixed
 * column filters.
 * @typeParam T - Entity type.
 * @param table - The entity list's table.
 * @returns The entity list's filters.
 */
export const useFilters = <T extends RowData>(
  table: Table<T>,
): EntityListFilters => {
  const { exploreState } = useExploreState();
  const { categoryGroups, categoryViews } = exploreState;
  const { fixedColumnFilters } = table.options;
  return useMemo(
    () =>
      buildEntityListFilters(
        categoryViews,
        categoryGroups,
        // Read from the option, not `getFixedColumnFilters(table)`: the table instance stays the same when its options
        // change, so the memo depends on the option itself.
        fixedColumnFilters ?? [],
      ),
    [categoryGroups, categoryViews, fixedColumnFilters],
  );
};
