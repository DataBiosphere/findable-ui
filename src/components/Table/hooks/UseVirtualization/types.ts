import { Row, RowData } from "@tanstack/react-table";
import { Virtualizer } from "@tanstack/react-virtual";
import { RefObject } from "react";

/**
 * Row virtualizer: against the page, or against the table's own scroll box.
 */
export type TableVirtualizer =
  Virtualizer<HTMLDivElement, Element> | Virtualizer<Window, Element>;

/**
 * Return type for the useVirtualization hook.
 */
export interface UseVirtualizationProps<T extends RowData> {
  /** Whether the rows virtualize against the page, which scrolls rather than the table. */
  pageScroll: boolean;
  rows: Row<T>[];
  scrollElementRef: RefObject<HTMLDivElement | null>;
  /** Row virtualizer; undefined when the table doesn't virtualize its rows, and renders every row. */
  virtualizer: TableVirtualizer | undefined;
}
