import { useCallback, useLayoutEffect, useRef } from "react";
import type {
  GetFocusFallback,
  PendingRemoval,
  UseFocusAfterRemoval,
} from "./types";
import { recordPendingRemoval, settlePendingRemoval } from "./utils";

/**
 * Keeps keyboard focus in a list of removable chips when one is removed. Call `onRemoving` just before a removal: if
 * focus is inside the list, the focused chip's position and the number of chips are recorded. Once fewer chips are
 * rendered, focus moves to the chip now at that position, or the last chip when the removed one was last, or, when no
 * chip is left, to the fallback; if the user has moved focus elsewhere by then, it is left there. It checks the
 * rendered chips after each commit of the component using it, so it works whether the list updates in the same render
 * or after a request; the component must call the hook even when it renders no chips.
 * @returns The container ref and the function to call before a removal.
 */
export const useFocusAfterRemoval = <
  T extends HTMLElement,
>(): UseFocusAfterRemoval<T> => {
  const containerRef = useRef<T>(null);
  const pendingRef = useRef<PendingRemoval | null>(null);

  // No dependencies: runs after every commit, and returns at once unless a removal is pending.
  useLayoutEffect(() => {
    pendingRef.current = settlePendingRemoval(
      containerRef.current,
      pendingRef.current,
    );
  });

  const onRemoving = useCallback(
    (getFallback: GetFocusFallback): void =>
      recordPendingRemoval(containerRef, pendingRef, getFallback),
    [],
  );

  return { containerRef, onRemoving };
};
