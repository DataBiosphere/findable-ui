import { JSX } from "react";
import { EXPLORE_MODE } from "../../../../../hooks/useExploreMode/types";
import { useExploreMode } from "../../../../../hooks/useExploreMode/useExploreMode";
import { CSFetchCSFilter } from "../strategies/CSFetchCSFilter/csFetchCSFilter";
import { SSFetchCSFilter } from "../strategies/SSFetchCSFilter/ssFetchCSFilter";
import { SSFetchSSFilter } from "../strategies/SSFetchSSFilter/ssFetchSSFilter";
import type { TableSelectorProps } from "./types";

/**
 * Table strategy selector for the entity list: renders the one table strategy for the current entity's explore mode,
 * which builds the entity list's TanStack table and passes it to its children.
 *
 * Available strategies:
 * - SSFetchSSFilter: Server-side fetch with server-side filter.
 * - SSFetchCSFilter: Server-side fetch with client-side filter.
 * - CSFetchCSFilter: Client-side fetch with client-side filter.
 * @typeParam T - Entity type.
 * @param props - Props.
 * @param props.children - Renders the content that uses the table.
 * @param props.entityListType - Entity list type of the explore page.
 * @returns The selected table strategy.
 */
export const TableSelector = <T = unknown,>({
  children,
  entityListType,
}: TableSelectorProps<T>): JSX.Element => {
  const mode = useExploreMode();
  switch (mode) {
    case EXPLORE_MODE.CS_FETCH_CS_FILTERING:
      return (
        <CSFetchCSFilter entityListType={entityListType}>
          {children}
        </CSFetchCSFilter>
      );
    case EXPLORE_MODE.SS_FETCH_CS_FILTERING:
      return (
        <SSFetchCSFilter entityListType={entityListType}>
          {children}
        </SSFetchCSFilter>
      );
    case EXPLORE_MODE.SS_FETCH_SS_FILTERING:
      return (
        <SSFetchSSFilter entityListType={entityListType}>
          {children}
        </SSFetchSSFilter>
      );
  }
};
