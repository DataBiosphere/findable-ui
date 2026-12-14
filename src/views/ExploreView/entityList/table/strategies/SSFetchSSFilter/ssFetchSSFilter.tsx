import { RowData } from "@tanstack/react-table";
import { Fragment, JSX } from "react";
import type { TableSelectorProps } from "../../selector/types";
import { useAdapter } from "./adapter/useAdapter";

/**
 * Server-side fetch and server-side filter table strategy: builds the entity list table for rows the server filters,
 * sorts and pages, and passes it to its children.
 * @typeParam T - Entity type.
 * @param props - Props.
 * @param props.children - Renders the content that uses the table.
 * @param props.entityListType - Entity list type of the explore page.
 * @returns The children, rendered with the table.
 */
export const SSFetchSSFilter = <T extends RowData = unknown>({
  children,
  entityListType,
}: TableSelectorProps<T>): JSX.Element => {
  const { table } = useAdapter<T>(entityListType);
  return <Fragment>{children({ table })}</Fragment>;
};
