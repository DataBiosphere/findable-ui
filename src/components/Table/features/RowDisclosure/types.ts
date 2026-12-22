import type { OnChangeFn, Row, RowData, Updater } from "@tanstack/react-table";

/**
 * Row disclosure API added to the TanStack table.
 */
export interface RowDisclosureInstance {
  /**
   * Resets the row disclosure state to the table's initial state, or, with `defaultState` true, to no disclosed rows, as TanStack's `resetExpanded` does.
   */
  resetRowDisclosure: (defaultState?: boolean) => void;
  setRowDisclosure: (updater: Updater<RowDisclosureState>) => void;
}

/**
 * Row disclosure options added to the TanStack table options.
 */
export interface RowDisclosureOptions<T extends RowData> {
  enableMultiRowDisclosure?: boolean;
  enableRowDisclosure?: boolean;
  getRowCanDisclose?: (row: Row<T>) => boolean;
  onRowDisclosureChange?: OnChangeFn<RowDisclosureState>;
}

/**
 * Row disclosure API added to the TanStack row.
 */
export interface RowDisclosureRow {
  getCanDisclose: () => boolean;
  getIsDisclosed: () => boolean;
  toggleDisclosed: (value?: boolean) => void;
}

/**
 * Whether each row's details are disclosed, by row id. A row that isn't listed is not disclosed.
 */
export type RowDisclosureState = Record<string, boolean>;

/**
 * Row disclosure state added to the TanStack table state.
 */
export interface RowDisclosureTableState {
  rowDisclosure: RowDisclosureState;
}
