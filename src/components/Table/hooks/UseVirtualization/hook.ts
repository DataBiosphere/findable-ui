import { RowData, Table } from "@tanstack/react-table";
import { useVirtualizer, useWindowVirtualizer } from "@tanstack/react-virtual";
import { useLayoutEffect, useRef, useState } from "react";
import { ROW_DIRECTION } from "../../common/entities";
import { VIRTUALIZATION_SCROLL_ELEMENT } from "../../features/Virtualization/constants";
import { VIRTUALIZER_OPTIONS } from "./constants";
import { UseVirtualizationProps } from "./types";
import {
  getRowsForVirtualization,
  getVirtualizationScrollElement,
  observeScrollMargin,
} from "./utils";

/**
 * Virtualizes the table's rows when the table registers the `VIRTUALIZATION` feature and enables it, against the element its
 * `virtualizationScrollElement` option names. Otherwise there is no virtualizer, and the table renders every row.
 * Against the page, the rows start at the table body's offset from the top of the page, which is observed as the content above
 * the table changes. Against the table's own scroll box, the box is the table container.
 * In the vertical row direction with grouping applied, only grouped rows are virtualized.
 * @param options - Hook options.
 * @param options.rowDirection - Row direction.
 * @param options.table - TanStack table instance.
 * @returns The rows, a ref for the table container, whether the rows virtualize against the page, and the virtualizer.
 */
export const useVirtualization = <T extends RowData>({
  rowDirection,
  table,
}: {
  rowDirection: ROW_DIRECTION;
  table: Table<T>;
}): UseVirtualizationProps<T> => {
  // Ref for the table container: the scroll box when virtualizing against it, and where the table body's offset is measured from.
  const scrollElementRef = useRef<HTMLDivElement>(null);
  const [scrollMargin, setScrollMargin] = useState(0);
  const scrollElement = getVirtualizationScrollElement(table);
  const pageScroll = scrollElement === VIRTUALIZATION_SCROLL_ELEMENT.PAGE;

  // Derive the list of rows eligible for virtualization based on grouping and row direction.
  const rows = getRowsForVirtualization(table, rowDirection);
  // The table container is unmounted while there are no rows, e.g. "No Results", and rendered again with them.
  const hasRows = rows.length > 0;

  useLayoutEffect(
    () =>
      pageScroll
        ? observeScrollMargin(scrollElementRef.current, setScrollMargin)
        : undefined,
    [hasRows, pageScroll],
  );

  // Build both virtualizers; at most the one for the table's scroll element is enabled.
  const options = { count: rows.length, ...VIRTUALIZER_OPTIONS };
  const windowVirtualizer = useWindowVirtualizer({
    ...options,
    enabled: pageScroll,
    scrollMargin,
  });
  const boxVirtualizer = useVirtualizer({
    ...options,
    enabled: scrollElement === VIRTUALIZATION_SCROLL_ELEMENT.TABLE,
    getScrollElement: () => scrollElementRef.current,
  });

  const virtualizer = pageScroll ? windowVirtualizer : boxVirtualizer;

  return {
    pageScroll,
    rows,
    scrollElementRef,
    virtualizer: scrollElement ? virtualizer : undefined,
  };
};
