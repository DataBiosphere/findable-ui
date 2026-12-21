import { VIRTUALIZATION_SCROLL_ELEMENT } from "./constants";

export type VirtualizationScrollElement =
  (typeof VIRTUALIZATION_SCROLL_ELEMENT)[keyof typeof VIRTUALIZATION_SCROLL_ELEMENT];

/**
 * Virtualization API added to the TanStack table instance.
 */
export interface VirtualizationInstance {
  getCanVirtualize: () => boolean;
}

/**
 * Virtualization options added to the TanStack table options.
 */
export interface VirtualizationOptions {
  enableVirtualization?: boolean;
  virtualizationScrollElement?: VirtualizationScrollElement;
}
