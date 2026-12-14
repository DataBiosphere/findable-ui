import { RowData } from "@tanstack/react-table";
import { JSX } from "react";
import { useConfig } from "../../../../../../../hooks/useConfig";
import { TableCreator } from "../../../../../../TableCreator/tableCreator";
import { EntityListProps } from "./types";

/**
 * Entity list table view, rendering the table with the entity's list view config. The page scrolls rather than the table.
 * @param props - Component props.
 * @param props.loading - Whether the table is loading.
 * @param props.table - TanStack table instance.
 * @returns The table view.
 */
export const TableView = <T extends RowData>({
  loading,
  table,
}: EntityListProps<T>): JSX.Element => {
  const { entityConfig } = useConfig();
  const { listView } = entityConfig;

  return (
    <TableCreator
      listView={listView}
      loading={loading}
      pageScroll
      table={table}
    />
  );
};
