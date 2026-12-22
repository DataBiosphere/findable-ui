import { chipClasses } from "@mui/material";
import type { RefObject } from "react";
import { isFocusWithin } from "../../utils/focus";
import type { GetFocusFallback, PendingRemoval } from "./types";

/**
 * Builds the pending removal for a list about to lose a chip, or null when focus isn't inside the list, so focus is
 * left alone.
 * @param container - Element holding the chips, or null before it mounts.
 * @param getFallback - Returns the element to focus when no chip is left.
 * @returns The pending removal, or null when focus isn't inside the list.
 */
export function buildPendingRemoval(
  container: HTMLElement | null,
  getFallback: GetFocusFallback,
): PendingRemoval | null {
  if (!container || !isFocusWithin(container)) return null;
  const chips = getChips(container);
  const focused = container.ownerDocument.activeElement as HTMLElement;
  return {
    count: chips.length,
    focused,
    getFallback,
    index: chips.indexOf(focused),
  };
}

/**
 * Returns the removable chips inside the given element, in document order. A chip with no remove action, such as a
 * fixed filter chip, isn't focusable, so it's left out.
 * @param container - Element holding the chips, or null once it has unmounted.
 * @returns The removable chips; empty when the container is null.
 */
export function getChips(container: HTMLElement | null): HTMLElement[] {
  if (!container) return [];
  return Array.from(
    container.querySelectorAll<HTMLElement>(
      `.${chipClasses.root}.${chipClasses.deletable}`,
    ),
  );
}

/**
 * Returns the element to focus after a removal: the chip now at the removed chip's position, or the last chip when the
 * removed chip was last, or the fallback when no chip is left.
 * @param container - Element holding the chips, or null once it has unmounted.
 * @param pending - The pending removal.
 * @returns The element to focus, or null for none.
 */
export function getFocusTarget(
  container: HTMLElement | null,
  pending: PendingRemoval,
): HTMLElement | null {
  const chips = getChips(container);
  if (chips.length === 0) return pending.getFallback();
  return chips[Math.min(pending.index, chips.length - 1)];
}

/**
 * Returns true when focus can be moved after a removal without taking it from where the user put it: it fell to the
 * body when the focused chip unmounted, or is still on the element that held it when the removal was recorded (a chip
 * keyed by index can stay mounted with the next chip's label). Focus anywhere else, including another chip, was moved
 * by the user.
 * @param pending - The pending removal.
 * @returns True when focus can be moved.
 */
export function isFocusInPlace(pending: PendingRemoval): boolean {
  const { focused } = pending;
  const active = focused.ownerDocument.activeElement;
  return !active || active === focused.ownerDocument.body || active === focused;
}

/**
 * Records a removal about to happen in the pending ref, or clears the ref when focus isn't inside the list.
 * @param containerRef - Ref to the element holding the chips.
 * @param pendingRef - Ref holding the pending removal.
 * @param getFallback - Returns the element to focus when no chip is left.
 */
export function recordPendingRemoval(
  containerRef: RefObject<HTMLElement | null>,
  pendingRef: RefObject<PendingRemoval | null>,
  getFallback: GetFocusFallback,
): void {
  pendingRef.current = buildPendingRemoval(containerRef.current, getFallback);
}

/**
 * Acts on a pending removal once fewer chips are rendered than when it was recorded: moves focus to the target, unless
 * the user has moved focus elsewhere in the meantime, and drops the record either way.
 * @param container - Element holding the chips, or null once it has unmounted.
 * @param pending - The pending removal, or null for none.
 * @returns The pending removal to keep: unchanged while the list hasn't shrunk, otherwise null.
 */
export function settlePendingRemoval(
  container: HTMLElement | null,
  pending: PendingRemoval | null,
): PendingRemoval | null {
  if (!pending || getChips(container).length >= pending.count) return pending;
  if (isFocusInPlace(pending)) getFocusTarget(container, pending)?.focus();
  return null;
}
