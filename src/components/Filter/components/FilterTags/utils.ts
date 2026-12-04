import type { GetFocusFallback } from "../../../../hooks/useFocusAfterRemoval/types";
import type { FilterLabelRef } from "../Filter/types";

/**
 * Wraps a tag's remove function so it first tells `useFocusAfterRemoval` a tag is about to go, with the category's
 * label as where focus goes once no tag is left.
 * @param onRemove - Function that removes the tag's filter value.
 * @param onRemoving - `useFocusAfterRemoval`'s function to call just before a removal.
 * @param labelRef - Ref to the enclosing `Filter`'s label button, or null outside a `Filter`.
 * @returns The wrapped remove function.
 */
export function getRemoveHandler(
  onRemove: () => void,
  onRemoving: (getFallback: GetFocusFallback) => void,
  labelRef: FilterLabelRef | null,
): () => void {
  return (): void => {
    onRemoving(() => labelRef?.current ?? null);
    onRemove();
  };
}
