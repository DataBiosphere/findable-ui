import type {
  InitialTableState,
  RowData,
  Table,
  TableState,
} from "@tanstack/react-table";

/**
 * Builds a table's initial state from its current options, as TanStack's `createTable` builds it from the first
 * options: the options' initial state, completed by each table feature's initial state, in feature order.
 * @param table - Table.
 * @returns The table's initial state for its current options.
 */
export function buildInitialState<T extends RowData>(
  table: Table<T>,
): TableState {
  return table._features.reduce<InitialTableState>(
    (state, feature) => feature.getInitialState?.(state) ?? state,
    { ...table.options.initialState },
  ) as TableState;
}
