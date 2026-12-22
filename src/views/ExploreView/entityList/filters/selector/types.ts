import type { ReactNode } from "react";
import type { EntityListTable } from "../../table/types";
import type { EntityListFilters } from "../types";

/**
 * Props of the entity list's filter selector.
 */
export interface FilterSelectorProps<T = unknown> extends EntityListTable<T> {
  children: (props: EntityListFilters) => ReactNode;
}
