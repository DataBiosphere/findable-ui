import { jest } from "@jest/globals";
import type { Row, RowData } from "@tanstack/react-table";
import {
  handleToggleExpanded,
  isSelectingText,
} from "../src/components/Table/components/TableFeatures/RowExpanding/utils";

/**
 * Stubs window.getSelection to return the given text.
 * @param text - Selected text.
 */
function mockSelection(text: string): void {
  jest
    .spyOn(window, "getSelection")
    .mockReturnValue({ toString: () => text } as Selection);
}

/**
 * Builds an expandable, ungrouped row whose toggle is a mock.
 * @returns The row and its toggle mock.
 */
function buildRow(): { row: Row<RowData>; toggleExpanded: jest.Mock } {
  const toggleExpanded = jest.fn();
  const row = {
    getCanExpand: () => true,
    getIsGrouped: () => false,
    toggleExpanded,
  } as unknown as Row<RowData>;
  return { row, toggleExpanded };
}

describe("row expanding utils", () => {
  afterEach(() => {
    jest.restoreAllMocks();
  });

  it("reports a text selection only when the page has selected text", () => {
    mockSelection("");
    expect(isSelectingText()).toBe(false);
    mockSelection("selected text");
    expect(isSelectingText()).toBe(true);
  });

  it("expands a row on click when no text is selected", () => {
    mockSelection("");
    const { row, toggleExpanded } = buildRow();
    handleToggleExpanded(row);
    expect(toggleExpanded).toHaveBeenCalledTimes(1);
  });

  it("does not expand a row while the user is selecting text", () => {
    mockSelection("selected text");
    const { row, toggleExpanded } = buildRow();
    handleToggleExpanded(row);
    expect(toggleExpanded).not.toHaveBeenCalled();
  });
});
