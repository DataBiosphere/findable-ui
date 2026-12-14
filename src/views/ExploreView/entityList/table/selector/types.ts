import type { ReactNode } from "react";
import type { ExploreViewProps } from "../../../types";
import type { EntityListTable } from "../types";

/**
 * Props of the entity list's table strategy selector, and of each table strategy.
 */
export interface TableSelectorProps<T = unknown> extends Pick<
  ExploreViewProps<T>,
  "entityListType"
> {
  children: (props: EntityListTable<T>) => ReactNode;
}
