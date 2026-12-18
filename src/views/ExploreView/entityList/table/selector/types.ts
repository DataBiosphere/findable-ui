import type { ReactNode } from "react";
import type { ExploreViewProps } from "../../../types";
import type { EntityListTable } from "../types";

/**
 * Props of the entity list's table selector.
 */
export interface TableSelectorProps<T = unknown> extends Pick<
  ExploreViewProps<T>,
  "entityListType"
> {
  children: (props: EntityListTable<T>) => ReactNode;
}
