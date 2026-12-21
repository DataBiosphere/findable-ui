import {
  RowData,
  Table,
  TableFeature,
  TableOptionsResolved,
} from "@tanstack/react-table";
import { getCanVirtualize } from "./utils";

/**
 * The element a table's rows virtualize against, set as the table's `virtualizationScrollElement` option:
 * - `PAGE`: the window. The page scrolls, not the table, and the rows start at the table body's offset from the top of the
 *   page. Use it where the page always scrolls and the table grows with its rows.
 * - `TABLE`: the table's own scroll box, the table container. Use it where the box has a height limit and scrolls.
 *
 * The table's caller chooses, because only the caller knows its layout; the hook doesn't check the browser. A page with a
 * fallback layout for browsers without scroll-driven animations chooses with `useVirtualizationScrollElement`.
 */
export const VIRTUALIZATION_SCROLL_ELEMENT = {
  PAGE: "PAGE",
  TABLE: "TABLE",
} as const;

/**
 * Row virtualization, as a TanStack table feature. A table virtualizes its rows only when it:
 * 1. registers this feature in `_features`;
 * 2. sets `enableVirtualization: true` (false by default);
 * 3. sets `virtualizationScrollElement` to the element its rows virtualize against (no default; `useVirtualization` throws
 *    without it).
 *
 * Otherwise `useVirtualization` returns no virtualizer and the table body renders every row.
 *
 * Adds `table.getCanVirtualize()`, true when `enableVirtualization` is set.
 */
export const VIRTUALIZATION: TableFeature = {
  createTable: <T extends RowData>(table: Table<T>): void => {
    table.getCanVirtualize = (): boolean => getCanVirtualize(table);
  },
  getDefaultOptions: <T extends RowData>(): Partial<
    TableOptionsResolved<T>
  > => ({ enableVirtualization: false }),
};
