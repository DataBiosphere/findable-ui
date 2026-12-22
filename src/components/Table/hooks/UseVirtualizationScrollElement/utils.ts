import { VIRTUALIZATION_SCROLL_ELEMENT } from "../../features/Virtualization/constants";
import type { VirtualizationScrollElement } from "../../features/Virtualization/types";
import { supportsPageScroll } from "../UseVirtualization/utils";

/**
 * Returns the client's scroll element: the page where the browser supports the page scroll layout, and otherwise the table's own
 * scroll box, as in the fallback layout.
 * @returns The scroll element.
 */
export function getClientScrollElement(): VirtualizationScrollElement {
  return supportsPageScroll()
    ? VIRTUALIZATION_SCROLL_ELEMENT.PAGE
    : VIRTUALIZATION_SCROLL_ELEMENT.TABLE;
}

/**
 * Returns the server's scroll element, which React also uses for the hydration render: the page.
 * @returns The page scroll element.
 */
export function getServerScrollElement(): VirtualizationScrollElement {
  return VIRTUALIZATION_SCROLL_ELEMENT.PAGE;
}
