import { useSyncExternalStore } from "react";
import { subscribeToNothing } from "../../../../hooks/useIsHydrated/utils";
import type { VirtualizationScrollElement } from "../../features/Virtualization/types";
import { getClientScrollElement, getServerScrollElement } from "./utils";

/**
 * Returns the `virtualizationScrollElement` for a table on a page whose layout follows the browser: the page scrolls where the
 * browser supports scroll-driven animations, and otherwise the page fits the window and the table scrolls in its own box.
 * Such a layout switches in CSS with `@supports` and `SUPPORTS_SCROLL_DRIVEN_ANIMATIONS`; this hook asks the browser the same
 * question, through `supportsPageScroll()`, so the rows virtualize against the element that scrolls:
 * - `PAGE` where the browser supports the page scroll layout;
 * - `TABLE` otherwise.
 *
 * `PAGE` on the server and in the hydration render, as the page scroll layout renders there, then checked in the browser.
 * The explore page has this layout.
 * @returns The scroll element.
 */
export const useVirtualizationScrollElement = (): VirtualizationScrollElement =>
  useSyncExternalStore(
    subscribeToNothing,
    getClientScrollElement,
    getServerScrollElement,
  );
