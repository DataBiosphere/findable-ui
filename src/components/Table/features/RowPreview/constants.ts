import {
  functionalUpdate,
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
import { RowPreviewState } from "./entities";
import {
  assertRowPreviewRowId,
  getIsPreview,
  getIsRowPreview,
  getRowPreviewRow,
  togglePreview,
  toggleRowPreview,
} from "./utils";

export const ROW_PREVIEW: TableFeature = {
  createRow: <T extends RowData>(row: Row<T>, table: Table<T>): void => {
    row.getIsPreview = (): boolean => {
      return getIsPreview(row, table);
    };
    row.togglePreview = (): void => {
      togglePreview(row, table);
    };
  },
  createTable: <T extends RowData>(table: Table<T>): void => {
    // The row last returned by getRowPreviewRow, so a closing panel keeps it after it leaves the table's rows.
    // Each call stores the row it returns, so React rendering twice gives the same result.
    let keptRow: Row<T> | undefined;
    table.getIsRowPreview = (): boolean => {
      return getIsRowPreview(table);
    };
    table.getRowPreviewRow = (): Row<T> | undefined => {
      keptRow = getRowPreviewRow(table, keptRow);
      return keptRow;
    };
    table.resetRowPreview = (): void => {
      keptRow = undefined;
      table.setRowPreview(undefined);
    };
    table.setRowPreview = (updater: Updater<RowPreviewState>): void => {
      assertRowPreviewRowId(table);
      const safeUpdater: Updater<RowPreviewState> = (old: RowPreviewState) => {
        return functionalUpdate(updater, old);
      };
      return table.options.onRowPreviewChange?.(safeUpdater);
    };
    table.toggleRowPreview = (): void => {
      toggleRowPreview(table);
    };
  },
  getDefaultOptions: <T extends RowData>(
    table: Table<T>,
  ): Partial<TableOptionsResolved<T>> => {
    return {
      enableRowPreview: false,
      onRowPreviewChange: makeStateUpdater("rowPreview", table),
    };
  },
  getInitialState: (initialState?: InitialTableState): Partial<TableState> => {
    return {
      ...initialState,
      rowPreview: undefined,
    } as Partial<TableState>;
  },
};
