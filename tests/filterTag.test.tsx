import { jest } from "@jest/globals";
import "@testing-library/jest-dom";
import { act, fireEvent, render, screen } from "@testing-library/react";
import { FilterTag } from "../src/components/Filter/components/FilterTag/filterTag";

const MUI_CHIP_DELETE_ICON = ".MuiChip-deleteIcon";
const MUI_CHIP_LABEL = ".MuiChip-label";
const MUI_CHIP_ROOT = ".MuiChip-root";
const SHORT_LABEL = "short";
const LONG_LABEL = "this label is wide enough to overflow its container";
const REMOVE_FILTER = "Remove filter: ";

const observerCallbacks: ResizeObserverCallback[] = [];

beforeEach(() => {
  observerCallbacks.length = 0;
  global.ResizeObserver = jest.fn().mockImplementation((cb) => {
    observerCallbacks.push(cb as ResizeObserverCallback);
    return {
      disconnect: jest.fn(),
      observe: jest.fn(),
      unobserve: jest.fn(),
    };
  }) as unknown as typeof ResizeObserver;
});

/**
 * Renders a filter tag whose label measures as truncated or not, and flushes the measurement.
 * @param label - Tag label.
 * @param isTruncated - Whether the label measures wider than its box.
 * @param onRemove - Function invoked to remove the filter.
 * @returns The rendered container.
 */
function renderMeasuredTag(
  label: string,
  isTruncated: boolean,
  onRemove: () => void = (): void => undefined,
): HTMLElement {
  const { container } = render(<FilterTag label={label} onRemove={onRemove} />);
  setDimensions(
    container.querySelector<HTMLElement>(MUI_CHIP_LABEL)!,
    100,
    isTruncated ? 200 : 100,
  );
  triggerResize();
  return container;
}

/**
 * Override an element's measured dimensions so the overflow check
 * (`offsetWidth < scrollWidth`) returns a deterministic result in jsdom.
 * @param el - Target element (the rendered `.MuiChip-label`).
 * @param offsetWidth - Visible content-box width.
 * @param scrollWidth - Intrinsic content width.
 */
function setDimensions(
  el: HTMLElement,
  offsetWidth: number,
  scrollWidth: number,
): void {
  Object.defineProperty(el, "offsetWidth", {
    configurable: true,
    value: offsetWidth,
  });
  Object.defineProperty(el, "scrollWidth", {
    configurable: true,
    value: scrollWidth,
  });
}

/**
 * Synchronously trigger every captured ResizeObserver callback inside an
 * `act` block so the resulting setState is flushed before the test reads
 * DOM state.
 */
function triggerResize(): void {
  act(() => {
    observerCallbacks.forEach((cb) =>
      cb([] as unknown as ResizeObserverEntry[], {} as ResizeObserver),
    );
  });
}

describe("FilterTag tooltip title", () => {
  it("suppresses the tooltip when the label fits", async () => {
    const container = renderMeasuredTag(SHORT_LABEL, false);

    fireEvent.mouseOver(container.querySelector(MUI_CHIP_ROOT)!);
    // MUI suppresses the tooltip popper entirely when `title` is null.
    expect(screen.queryByRole("tooltip")).toBeNull();
  });

  it("shows the label as the tooltip title when truncated", async () => {
    const container = renderMeasuredTag(LONG_LABEL, true);

    fireEvent.mouseOver(container.querySelector(MUI_CHIP_ROOT)!);
    const tooltip = await screen.findByRole("tooltip");
    expect(tooltip.textContent).toContain(LONG_LABEL);
  });

  it("clears the tooltip title when the label later fits again", async () => {
    // First measurement reports overflow.
    const container = renderMeasuredTag(LONG_LABEL, true);
    // Then container resizes such that the label now fits.
    setDimensions(
      container.querySelector<HTMLElement>(MUI_CHIP_LABEL)!,
      200,
      200,
    );
    triggerResize();

    fireEvent.mouseOver(container.querySelector(MUI_CHIP_ROOT)!);
    expect(screen.queryByRole("tooltip")).toBeNull();
  });
});

describe("FilterTag accessible name", () => {
  it("names a tag whose label fits as removing its filter", () => {
    renderMeasuredTag(SHORT_LABEL, false);
    expect(
      screen.getByRole("button", { name: REMOVE_FILTER + SHORT_LABEL }),
    ).toBeInTheDocument();
  });

  it("keeps the name when the label is truncated", () => {
    // Without the tooltip's `describeChild`, MUI sets the chip's `aria-label` to the title, which drops the prefix.
    renderMeasuredTag(LONG_LABEL, true);
    expect(
      screen.getByRole("button", { name: REMOVE_FILTER + LONG_LABEL }),
    ).toBeInTheDocument();
  });

  it("keeps the name, and is described by the tooltip, while the tooltip shows", async () => {
    const container = renderMeasuredTag(LONG_LABEL, true);
    fireEvent.mouseOver(container.querySelector(MUI_CHIP_ROOT)!);
    await screen.findByRole("tooltip");
    const chip = screen.getByRole("button", {
      name: REMOVE_FILTER + LONG_LABEL,
    });
    expect(chip).toHaveAccessibleDescription(LONG_LABEL);
  });
});

describe("FilterTag removal", () => {
  it("removes its filter when the chip is clicked", () => {
    const onRemove = jest.fn();
    const container = renderMeasuredTag(SHORT_LABEL, false, onRemove);
    fireEvent.click(container.querySelector(MUI_CHIP_ROOT)!);
    expect(onRemove).toHaveBeenCalledTimes(1);
  });

  it("removes its filter when the close icon is clicked", () => {
    const onRemove = jest.fn();
    const container = renderMeasuredTag(SHORT_LABEL, false, onRemove);
    fireEvent.click(container.querySelector(MUI_CHIP_DELETE_ICON)!);
    expect(onRemove).toHaveBeenCalledTimes(1);
  });
});
