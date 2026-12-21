import { Row, RowData, Table } from "@tanstack/react-table";
import { SUPPORTS_SCROLL_DRIVEN_ANIMATIONS } from "../../../../styles/common/constants/supports";
import { ROW_DIRECTION } from "../../common/entities";
import { VIRTUALIZATION } from "../../features/Virtualization/constants";
import type { VirtualizationScrollElement } from "../../features/Virtualization/types";

/**
 * Filters and returns the appropriate rows for a virtualized table based on row direction
 * and grouping state.
 * @param table - Table.
 * @param rowDirection - Row direction.
 * @returns Rows based on the provided row direction and table grouping state.
 */
export function getRowsForVirtualization<T extends RowData>(
  table: Table<T>,
  rowDirection: ROW_DIRECTION,
): Row<T>[] {
  const { getRowModel, getState } = table;
  const { rows } = getRowModel();
  const { grouping } = getState();

  // If the row direction is DEFAULT, return all rows.
  if (rowDirection === ROW_DIRECTION.DEFAULT) return rows;

  // If the table is not grouped, return all rows.
  if (grouping.length === 0) return rows;

  // If the row direction is VERTICAL, return only grouped rows.
  return rows.filter(({ getIsGrouped }) => getIsGrouped());
}

/**
 * Returns the element the table's rows virtualize against: none unless the table registers the `VIRTUALIZATION` feature and
 * enables it, and otherwise the page or the table's own scroll box, as the table's `virtualizationScrollElement` option says.
 * @param table - Table.
 * @returns The scroll element, or undefined when the rows aren't virtualized.
 * @throws If virtualization is enabled without a `virtualizationScrollElement`.
 */
export function getVirtualizationScrollElement<T extends RowData>(
  table: Table<T>,
): VirtualizationScrollElement | undefined {
  if (!table._features.includes(VIRTUALIZATION) || !table.getCanVirtualize())
    return;
  const { virtualizationScrollElement } = table.options;
  if (!virtualizationScrollElement) {
    throw new Error(
      "The table enables virtualization without a `virtualizationScrollElement`: set it to `VIRTUALIZATION_SCROLL_ELEMENT.PAGE` or `VIRTUALIZATION_SCROLL_ELEMENT.TABLE`.",
    );
  }
  return virtualizationScrollElement;
}

/**
 * Returns the table body's offset from the top of the page.
 * @param container - Table container.
 * @returns The offset, in pixels.
 */
export function getScrollMargin(container: HTMLElement): number {
  const body = container.querySelector("tbody") ?? container;
  return body.getBoundingClientRect().top + window.scrollY;
}

/**
 * Observes the table body's offset from the top of the page, which changes when the content above the table changes (alerts, wrapping, the window width).
 * @param container - Table container; nothing is observed when null, or where ResizeObserver is unavailable.
 * @param onChange - Called with the offset, in pixels.
 * @returns Cleanup that stops observing.
 */
export function observeScrollMargin(
  container: HTMLElement | null,
  onChange: (scrollMargin: number) => void,
): (() => void) | undefined {
  if (!container || typeof ResizeObserver === "undefined") return;
  const update = (): void => onChange(getScrollMargin(container));
  update();
  const observer = new ResizeObserver(update);
  observer.observe(document.body);
  return (): void => observer.disconnect();
}

/**
 * Returns whether the browser supports the page scroll layout, where the page scrolls and the table's column head pins. The same query switches the layout's styles.
 * @returns True if the page scroll layout is supported.
 */
export function supportsPageScroll(): boolean {
  return (
    typeof CSS !== "undefined" &&
    CSS.supports(SUPPORTS_SCROLL_DRIVEN_ANIMATIONS)
  );
}
