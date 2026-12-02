import type { MouseEvent } from "react";

/**
 * Stops a click on a tooltip chip reaching the row, so a press that opens the tooltip on a touch device doesn't also
 * toggle row expansion.
 * @param event - The chip's click event.
 */
export function stopPropagation(event: MouseEvent<HTMLDivElement>): void {
  event.stopPropagation();
}
