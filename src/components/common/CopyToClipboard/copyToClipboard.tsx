import { ContentCopyRounded } from "@mui/icons-material";
import { IconButton, Tooltip } from "@mui/material";
import copy from "copy-to-clipboard";
import { JSX, useEffect, useState } from "react";
import { ARIA_LABEL, COPY_OPTIONS } from "./constants";

/**
 * Props for the CopyToClipboard component.
 */
export interface CopyToClipboardProps {
  copyStr: string;
}

/**
 * Renders an icon button that copies the given string to the clipboard, showing a "Link Copied" tooltip for 2 seconds
 * after each successful copy.
 * @param props - Component props.
 * @param props.copyStr - String to copy to the clipboard.
 * @returns The copy to clipboard button.
 */
export const CopyToClipboard = ({
  copyStr,
}: CopyToClipboardProps): JSX.Element => {
  // When the last successful copy happened, or null when the tooltip is closed.
  const [copiedAt, setCopiedAt] = useState<number | null>(null);

  /**
   * Copies string to clipboard and, when the copy succeeds, records when, which opens the tooltip.
   * @param str - String to copy to clipboard.
   * @returns Promise that settles once the copy has finished.
   */
  const onCopyToClipboard = async (str: string): Promise<void> => {
    if (await copy(str, COPY_OPTIONS)) setCopiedAt(Date.now());
  };

  // Closes the tooltip 2 seconds after the last successful copy; each successful copy restarts the timer.
  useEffect(() => {
    if (copiedAt !== null) {
      const tooltipTimeout = setTimeout(() => {
        setCopiedAt(null);
      }, 2000);
      return (): void => clearTimeout(tooltipTimeout);
    }
  }, [copiedAt]);

  return (
    <Tooltip
      arrow
      disableHoverListener
      open={copiedAt !== null}
      placement="top"
      title={"Link Copied"}
    >
      {/*
       * MUI copies a string Tooltip title onto the child as aria-label, which
       * would name this button after the post-copy confirmation ("Link Copied")
       * rather than the action it performs. An explicit aria-label wins, so the
       * name describes the action and the tooltip stays the confirmation.
       */}
      <IconButton
        aria-label={ARIA_LABEL.COPY}
        onClick={(): Promise<void> => onCopyToClipboard(copyStr)}
        size="xxsmall"
      >
        <ContentCopyRounded color="primary" fontSize="small" />
      </IconButton>
    </Tooltip>
  );
};
