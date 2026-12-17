import { Fragment, JSX } from "react";
import { useAdapter } from "../adapter/useAdapter";
import type { TableSelectorProps } from "./types";

/**
 * Builds the entity list's TanStack table and passes it to its children. One table serves every entity and explore
 * mode, with the options for the current entity's explore mode, so a switch to another entity keeps everything the
 * children render mounted.
 * @typeParam T - Entity type.
 * @param props - Props.
 * @param props.children - Renders the content that uses the table.
 * @param props.entityListType - Entity list type of the explore page.
 * @returns The children, rendered with the table.
 */
export const TableSelector = <T = unknown,>({
  children,
  entityListType,
}: TableSelectorProps<T>): JSX.Element => {
  const { table } = useAdapter<T>(entityListType);
  return <Fragment>{children({ table })}</Fragment>;
};
