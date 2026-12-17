import type {
  RowData,
  Table,
  TableFeature,
  TableState,
} from "@tanstack/react-table";
import { buildInitialState } from "./utils";

/**
 * Options initial state: makes `table.initialState` follow the table's current `initialState` option. TanStack builds
 * `table.initialState` once, from the options the table is created with, and every reset (`resetSorting`,
 * `resetExpanded`, `table.reset` and the others) reads it. A table that serves more than one entity, with each entity's
 * initial state in its options, would otherwise reset to the first entity's initial state. Written against TanStack
 * Table 8, which sets `table.initialState` before it runs each feature's `createTable`.
 */
export const OPTIONS_INITIAL_STATE: TableFeature = {
  createTable: <T extends RowData>(table: Table<T>): void => {
    Object.defineProperty(table, "initialState", {
      configurable: true,
      enumerable: true,
      get: (): TableState => buildInitialState(table),
    });
  },
};
