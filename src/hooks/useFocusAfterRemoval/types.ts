import type { RefObject } from "react";

/**
 * Returns the element to focus when no chip is left after a removal, or null for none.
 */
export type GetFocusFallback = () => HTMLElement | null;

/**
 * A removal waiting for the chip list to shrink, recorded while focus was inside the list.
 */
export interface PendingRemoval {
  /** Number of chips in the list before the removal. */
  count: number;
  /** Element that held focus when the removal was recorded: the removed chip, or "Clear all". */
  focused: HTMLElement;
  getFallback: GetFocusFallback;
  index: number;
}

/**
 * The value `useFocusAfterRemoval` returns.
 */
export interface UseFocusAfterRemoval<T extends HTMLElement> {
  /** Ref for the element that holds the chips. */
  containerRef: RefObject<T | null>;
  /** Call just before removing a chip, or every chip, with the element to focus when none is left. */
  onRemoving: (getFallback: GetFocusFallback) => void;
}
