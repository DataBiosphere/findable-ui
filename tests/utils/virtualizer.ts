import type { Row, RowData } from "@tanstack/react-table";
import type { TableVirtualizer } from "../../src/components/Table/hooks/UseVirtualization/types";

// A stable reference, so it never changes a prop the memoized card row compares: a new measureElement would re-render
// every card and hide a broken memo key.
const measureElement = (): undefined => undefined;

/**
 * Returns a stub virtualizer that puts every row in view: the real one measures a scroll container, which jsdom lacks.
 * @param rows - Rows to virtualize.
 * @returns The stub virtualizer.
 */
export function getAllRowsVirtualizer<T extends RowData>(
  rows: Row<T>[],
): TableVirtualizer {
  return {
    getVirtualItems: () => rows.map((_, index) => ({ index, key: index })),
    measureElement,
  } as unknown as TableVirtualizer;
}
