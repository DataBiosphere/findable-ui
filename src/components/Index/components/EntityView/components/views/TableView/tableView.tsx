import { RowData } from "@tanstack/react-table";
import { JSX } from "react";
import { useConfig } from "../../../../../../../hooks/useConfig";
import { TableCreator } from "../../../../../../TableCreator/tableCreator";
import { EntityListProps } from "./types";

/**
 * Entity list table view, rendering the table with the entity's list view config. The table's options choose whether its rows virtualize against the page or its own scroll box.
 * A switch to another entity renders a new table, keyed by the entity's route.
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
  const { listView, route } = entityConfig;

  return (
    <TableCreator
      // The key gives each entity a new table: a switch to another entity unmounts this one and mounts the next.
      // Another entity is another table, with its own columns, rows and column widths, so it starts fresh rather than
      // keeping what the last entity's table left behind in the page:
      // - its scroll box starts at the left, not where the last table was scrolled sideways;
      // - its pinned column head measures its own header cells, not the last table's;
      // - its mobile cards collapse when they mount, as they do on a first load.
      // The key remounts only what this component renders. The TanStack table, built above it by the explore view's
      // table selector, stays mounted: its state, such as its sorting and grouping, follows each entity's explore
      // state, not this key.
      // When the entity list's content (a table, a stack of cards, a chart, or a table and a chart) is rendered by a
      // slot, this key belongs on a fragment around that slot, so whatever the slot renders starts fresh for each
      // entity in the same way.
      key={route}
      listView={listView}
      loading={loading}
      table={table}
    />
  );
};
