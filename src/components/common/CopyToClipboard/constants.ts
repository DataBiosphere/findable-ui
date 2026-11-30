export const ARIA_LABEL = {
  COPY: "Copy to clipboard",
} as const;

/**
 * Options for every `copy-to-clipboard` call. `fallbackToPrompt` keeps version 3's behaviour in version 4, which made
 * it opt-in: when both `navigator.clipboard` and `execCommand` fail, a `window.prompt()` shows the text to copy by
 * hand. Version 3 ignores the option.
 */
export const COPY_OPTIONS = {
  fallbackToPrompt: true,
} as const;
