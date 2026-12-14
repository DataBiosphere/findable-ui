import { RowData } from "@tanstack/react-table";
import { Fragment, JSX } from "react";
import type { TableSelectorProps } from "../../selector/types";
import { useAdapter } from "../CSFetchCSFilter/adapter/useAdapter";

/**
 * Server-side fetch and client-side filter table strategy: the server returns every row, so the table is the client-side
 * filter table, which filters, facets and sorts its own rows. Passes the table to its children.
 * @typeParam T - Entity type.
 * @param props - Props.
 * @param props.children - Renders the content that uses the table.
 * @param props.entityListType - Entity list type of the explore page.
 * @returns The children, rendered with the table.
 */
export const SSFetchCSFilter = <T extends RowData = unknown>({
  children,
  entityListType,
}: TableSelectorProps<T>): JSX.Element => {
  const { table } = useAdapter<T>(entityListType);
  return <Fragment>{children({ table })}</Fragment>;
};
