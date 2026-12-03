import { matchers } from "@emotion/jest";
import { jest } from "@jest/globals";
import { ThemeProvider } from "@mui/material";
import { act, fireEvent, render, screen } from "@testing-library/react";
import { createAppTheme } from "../src/theme/theme";

expect.extend(matchers);

const copy = jest.fn<() => Promise<boolean>>();

jest.unstable_mockModule("copy-to-clipboard", () => ({ default: copy }));

const { Code } = await import("../src/components/common/Code/code");
const { COPY_OPTIONS } =
  await import("../src/components/common/CopyToClipboard/constants");

const CODE = "npm install @databiosphere/findable-ui";

// The copied state shows "Copied!" in the code block's ::after.
const COPIED_CONTENT = '"Copied!"';
const COPIED_TARGET = { target: "::after" };

describe("Code", () => {
  beforeEach(() => {
    copy.mockReset();
    copy.mockResolvedValue(true);
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  it("should copy its code with the copy options when clicked", async () => {
    renderCode();
    await clickCode();
    expect(copy).toHaveBeenCalledWith(CODE, COPY_OPTIONS);
  });

  it("should show the copied state when the copy succeeds", async () => {
    renderCode();
    await clickCode();
    expect(getCodeBlock()).toHaveStyleRule(
      "content",
      COPIED_CONTENT,
      COPIED_TARGET,
    );
  });

  it("should keep the copied state for 2 seconds after the latest copy", async () => {
    jest.useFakeTimers();
    renderCode();
    await clickCode();
    advanceTime(1900);
    await clickCode();
    advanceTime(1500);
    expect(getCodeBlock()).toHaveStyleRule(
      "content",
      COPIED_CONTENT,
      COPIED_TARGET,
    );
    advanceTime(1500);
    expect(getCodeBlock()).not.toHaveStyleRule(
      "content",
      COPIED_CONTENT,
      COPIED_TARGET,
    );
  });

  it("should show no copied state when the copy fails", async () => {
    copy.mockResolvedValueOnce(false);
    renderCode();
    await clickCode();
    expect(copy).toHaveBeenCalledTimes(1);
    expect(getCodeBlock()).not.toHaveStyleRule(
      "content",
      COPIED_CONTENT,
      COPIED_TARGET,
    );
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
 * Clicks the code block and lets the copy's promise settle inside `act`.
 * @returns Promise that settles once the click's state updates are applied.
 */
async function clickCode(): Promise<void> {
  await act(async () => {
    fireEvent.click(screen.getByText(CODE));
  });
}

/**
 * Returns the code block, the `pre` around the code.
 * @returns The code block element.
 */
function getCodeBlock(): HTMLElement {
  return screen.getByText(CODE).parentElement as HTMLElement;
}

/**
 * Renders `Code` with the app theme, which its styles read.
 */
function renderCode(): void {
  render(
    <ThemeProvider theme={createAppTheme()}>
      <Code code={CODE} />
    </ThemeProvider>,
  );
}
