import { jest } from "@jest/globals";
import "@testing-library/jest-dom";
import { act, fireEvent, render, screen } from "@testing-library/react";

const copy = jest.fn<() => Promise<boolean>>();

// jsdom implements no execCommand, so the real module would fall back to
// window.prompt on click.
jest.unstable_mockModule("copy-to-clipboard", () => ({ default: copy }));

const { CopyToClipboard } =
  await import("../src/components/common/CopyToClipboard/copyToClipboard");
const { ARIA_LABEL } =
  await import("../src/components/common/CopyToClipboard/constants");

const CONFIRMATION = "Link Copied";
const COPY_STR = "https://example.com/data";

describe("CopyToClipboard", () => {
  beforeEach(() => {
    copy.mockReset();
    copy.mockResolvedValue(true);
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  // MUI copies a string Tooltip title onto the child as aria-label, which would
  // otherwise name the button after the post-copy confirmation ("Link Copied")
  // rather than the action it performs.
  it("should name the button after the action, not the confirmation", () => {
    render(<CopyToClipboard copyStr={COPY_STR} />);
    expect(
      screen.getByRole("button", { name: ARIA_LABEL.COPY }),
    ).not.toBeNull();
    expect(screen.queryByRole("button", { name: CONFIRMATION })).toBeNull();
  });

  // copy-to-clipboard 4 shows the prompt fallback only when asked; the literal pins `COPY_OPTIONS` itself.
  it("should copy the string with the prompt fallback on", async () => {
    render(<CopyToClipboard copyStr={COPY_STR} />);
    await clickCopy();
    expect(copy).toHaveBeenCalledWith(COPY_STR, { fallbackToPrompt: true });
  });

  it("should show the confirmation when the copy succeeds", async () => {
    render(<CopyToClipboard copyStr={COPY_STR} />);
    await clickCopy();
    expect(screen.getByText(CONFIRMATION)).not.toBeNull();
  });

  it("should keep the confirmation for 2 seconds after the latest copy", async () => {
    jest.useFakeTimers();
    render(<CopyToClipboard copyStr={COPY_STR} />);
    await clickCopy();
    advanceTime(1900);
    await clickCopy();
    advanceTime(1500);
    expect(screen.getByText(CONFIRMATION)).toBeVisible();
    advanceTime(1500);
    // Closing fades the tooltip out to opacity 0 before MUI removes it.
    expect(screen.getByText(CONFIRMATION)).not.toBeVisible();
  });

  it("should show no confirmation when the copy fails", async () => {
    copy.mockResolvedValueOnce(false);
    render(<CopyToClipboard copyStr={COPY_STR} />);
    await clickCopy();
    expect(copy).toHaveBeenCalledTimes(1);
    expect(screen.queryByText(CONFIRMATION)).toBeNull();
  });
});

/**
 * Moves the fake clock on, applying any state updates its timers make.
 * @param ms - Milliseconds to move the clock on by.
 */
function advanceTime(ms: number): void {
  act(() => {
    jest.advanceTimersByTime(ms);
  });
}

/**
 * Clicks the copy button and lets the copy's promise settle inside `act`.
 * @returns Promise that settles once the click's state updates are applied.
 */
async function clickCopy(): Promise<void> {
  await act(async () => {
    fireEvent.click(screen.getByRole("button", { name: ARIA_LABEL.COPY }));
  });
}
