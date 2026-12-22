import { Fragment, JSX } from "react";
import { useFilters } from "../hooks/UseFilters/hook";
import type { FilterSelectorProps } from "./types";

/**
 * Builds the entity list's filters and passes them to its children: the explore state's category views, with the
 * table's fixed column filters marked, and the views grouped by the category groups. Rendered inside `TableSelector`,
 * which gives it the table, so the filter sidebar and the chart view get the same views.
 * @typeParam T - Entity type.
 * @param props - Props.
 * @param props.children - Renders the content that uses the filters.
 * @param props.table - The entity list's table.
 * @returns The children, rendered with the filters.
 */
export const FilterSelector = <T = unknown,>({
  children,
  table,
}: FilterSelectorProps<T>): JSX.Element => {
  const filters = useFilters<T>(table);
  return <Fragment>{children(filters)}</Fragment>;
};
