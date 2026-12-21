import { VIRTUALIZATION_SCROLL_ELEMENT } from "../../features/Virtualization/constants";
import { VirtualizationOptions } from "../../features/Virtualization/types";

/**
 * The explore table's virtualization options: its rows are virtualized, against the page by default.
 * The explore strategies' adapters replace `virtualizationScrollElement` with `useVirtualizationScrollElement()`'s value, after the
 * entity's configured table options, so the rows virtualize against the element the explore layout scrolls: the page where the
 * browser supports scroll-driven animations, and the table's own scroll box in the fallback layout.
 */
export const VIRTUALIZATION_OPTIONS: Required<VirtualizationOptions> = {
  enableVirtualization: true,
  virtualizationScrollElement: VIRTUALIZATION_SCROLL_ELEMENT.PAGE,
};
