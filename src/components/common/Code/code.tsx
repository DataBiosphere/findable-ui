import copy from "copy-to-clipboard";
import { JSX, useEffect, useState } from "react";
import { COPY_OPTIONS } from "../CopyToClipboard/constants";
import { CodeBlock } from "./code.styles";

/**
 * Props for the Code component.
 */
export interface CodeProps {
  className?: string;
  code: string;
}

/**
 * Renders a code block that copies its code to the clipboard on click, showing a copied state for 2 seconds after each
 * successful copy.
 * @param props - Component props.
 * @param props.className - Class name applied to the code block.
 * @param props.code - Code to display and copy.
 * @returns The code block.
 */
export const Code = ({ className, code }: CodeProps): JSX.Element => {
  // When the last successful copy happened, or null when the copied state is off.
  const [copiedAt, setCopiedAt] = useState<number | null>(null);

  /**
   * Copies code to clipboard and, when the copy succeeds, records when, which turns the copied state on.
   * @param str - Code to copy to clipboard.
   * @returns Promise that settles once the copy has finished.
   */
  const onCopyCode = async (str: string): Promise<void> => {
    if (await copy(str, COPY_OPTIONS)) setCopiedAt(Date.now());
  };

  // Turns the copied state off 2 seconds after the last successful copy; each successful copy restarts the timer.
  useEffect(() => {
    if (copiedAt !== null) {
      const copiedTimeout = setTimeout(() => {
        setCopiedAt(null);
      }, 2000);
      return (): void => clearTimeout(copiedTimeout);
    }
  }, [copiedAt]);

  return (
    <CodeBlock
      className={className}
      copied={copiedAt !== null}
      onClick={(): Promise<void> => onCopyCode(code)}
    >
      <code>{code}</code>
    </CodeBlock>
  );
};
