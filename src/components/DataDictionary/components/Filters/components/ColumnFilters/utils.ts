import type { RefCallback } from "react";
import type { ColumnFilterButtons } from "../../types";

/**
 * Returns a ref callback that stores a column's filter button in the map, and removes it once the button unmounts.
 * @param buttons - Column filter buttons by column id, or null outside a `ColumnFilterButtonsProvider`.
 * @param columnId - Id of the button's column.
 * @returns The ref callback, or undefined when there is no map to store the button in.
 */
export function getButtonRef(
  buttons: ColumnFilterButtons | null,
  columnId: string,
): RefCallback<HTMLButtonElement> | undefined {
  if (!buttons) return;
  // React 19 calls the returned cleanup on unmount rather than calling the ref with null.
  return (button: HTMLButtonElement): (() => void) => {
    buttons.set(columnId, button);
    return (): void => {
      buttons.delete(columnId);
    };
  };
}
