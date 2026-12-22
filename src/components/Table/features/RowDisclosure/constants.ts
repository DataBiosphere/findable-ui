import {
  InitialTableState,
  makeStateUpdater,
  Row,
  RowData,
  Table,
  TableFeature,
  TableOptionsResolved,
  TableState,
  Updater,
} from "@tanstack/react-table";
import { RowDisclosureState } from "./types";
import { getCanDisclose, getIsDisclosed, toggleDisclosed } from "./utils";

/**
 * Row disclosure: holds whether each row's details are disclosed, by row id, apart from TanStack's `expanded`.
 * The vertical rows (cards) read it to show or hide each row's details. Rows start hidden unless the table's
 * `initialState.rowDisclosure` lists them. A row can be disclosed when it has details to show, unless the table's
 * `enableRowDisclosure` option is false or its `getRowCanDisclose` option says otherwise. With the
 * `enableMultiRowDisclosure` option false, disclosing a row hides the others.
 */
export const ROW_DISCLOSURE: TableFeature = {
  createRow: <T extends RowData>(row: Row<T>, table: Table<T>): void => {
    row.getCanDisclose = (): boolean => {
      return getCanDisclose(row, table);
    };
    row.getIsDisclosed = (): boolean => {
      return getIsDisclosed(row, table);
    };
    row.toggleDisclosed = (value?: boolean): void => {
      toggleDisclosed(row, table, value);
    };
  },
  createTable: <T extends RowData>(table: Table<T>): void => {
    table.resetRowDisclosure = (defaultState?: boolean): void => {
      table.setRowDisclosure(
        defaultState ? {} : table.initialState.rowDisclosure,
      );
    };
    table.setRowDisclosure = (updater: Updater<RowDisclosureState>): void => {
      table.options.onRowDisclosureChange?.(updater);
    };
  },
  getDefaultOptions: <T extends RowData>(
    table: Table<T>,
  ): Partial<TableOptionsResolved<T>> => {
    return {
      onRowDisclosureChange: makeStateUpdater("rowDisclosure", table),
    };
  },
  getInitialState: (initialState?: InitialTableState): Partial<TableState> => {
    // The table's own initial state comes last, so `initialState.rowDisclosure` replaces the empty default.
    return {
      rowDisclosure: {},
      ...initialState,
    } as Partial<TableState>;
  },
};
