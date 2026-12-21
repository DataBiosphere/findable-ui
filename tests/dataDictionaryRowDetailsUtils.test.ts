import { jest } from "@jest/globals";
import type { Row, RowData, Table } from "@tanstack/react-table";
import {
  getCanOpenRowDetails,
  isRowPreviewMode,
  toggleRowDetails,
} from "../src/components/DataDictionary/components/Table/utils";

interface MockRow {
  getCanDisclose: jest.Mock<() => boolean>;
  toggleDisclosed: jest.Mock<() => void>;
  togglePreview: jest.Mock<() => void>;
}

/**
 * Builds a row whose toggles are mocks.
 * @param canDisclose - Whether the row can be disclosed.
 * @returns The mock row.
 */
function buildRow(canDisclose = true): MockRow {
  return {
    getCanDisclose: jest.fn(() => canDisclose),
    toggleDisclosed: jest.fn(),
    togglePreview: jest.fn(),
  };
}

/**
 * Builds a table with the given row preview option.
 * @param enableRowPreview - The table's enableRowPreview option.
 * @returns The mock table.
 */
function buildTable(enableRowPreview?: boolean): Table<RowData> {
  return { options: { enableRowPreview } } as unknown as Table<RowData>;
}

/**
 * Stubs window.getSelection to return the given text.
 * @param text - Selected text.
 */
function mockSelection(text: string): void {
  jest
    .spyOn(window, "getSelection")
    .mockReturnValue({ toString: () => text } as Selection);
}

describe("data dictionary row details utils", () => {
  afterEach(() => {
    jest.restoreAllMocks();
  });

  it("previews rows only when enableRowPreview is true", () => {
    expect(isRowPreviewMode(buildTable(true))).toBe(true);
    expect(isRowPreviewMode(buildTable(false))).toBe(false);
    expect(isRowPreviewMode(buildTable())).toBe(false);
  });

  it("discloses the row by default", () => {
    mockSelection("");
    const row = buildRow();
    toggleRowDetails(row as unknown as Row<RowData>, buildTable());
    expect(row.toggleDisclosed).toHaveBeenCalledTimes(1);
    expect(row.togglePreview).not.toHaveBeenCalled();
  });

  it("previews the row in the preview mode", () => {
    mockSelection("");
    const row = buildRow();
    toggleRowDetails(row as unknown as Row<RowData>, buildTable(true));
    expect(row.togglePreview).toHaveBeenCalledTimes(1);
    expect(row.toggleDisclosed).not.toHaveBeenCalled();
  });

  it("opens a row that cannot be disclosed only in the preview mode", () => {
    const row = buildRow(false) as unknown as Row<RowData>;
    expect(getCanOpenRowDetails(row, buildTable(true))).toBe(true);
    expect(getCanOpenRowDetails(row, buildTable())).toBe(false);
  });

  it("previews a row that cannot be disclosed", () => {
    mockSelection("");
    const row = buildRow(false);
    toggleRowDetails(row as unknown as Row<RowData>, buildTable(true));
    expect(row.togglePreview).toHaveBeenCalledTimes(1);
  });

  it("does not disclose a row that cannot be disclosed", () => {
    mockSelection("");
    const row = buildRow(false);
    toggleRowDetails(row as unknown as Row<RowData>, buildTable());
    expect(row.toggleDisclosed).not.toHaveBeenCalled();
  });

  it.each([
    ["disclosure", undefined],
    ["preview", true],
  ])(
    "toggles nothing in the %s mode while the user is selecting text",
    (_mode, enableRowPreview) => {
      mockSelection("selected text");
      const row = buildRow();
      toggleRowDetails(
        row as unknown as Row<RowData>,
        buildTable(enableRowPreview),
      );
      expect(row.toggleDisclosed).not.toHaveBeenCalled();
      expect(row.togglePreview).not.toHaveBeenCalled();
    },
  );
});
