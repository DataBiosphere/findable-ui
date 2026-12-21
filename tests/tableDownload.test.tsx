import { jest } from "@jest/globals";
import { ThemeProvider } from "@mui/material";
import type { RowData, Table } from "@tanstack/react-table";
import { fireEvent, render, screen } from "@testing-library/react";
import { TABLE_DOWNLOAD_CLASS_NAME } from "../src/components/Table/components/TableFeatures/TableDownload/constants";
import { TableDownload } from "../src/components/Table/components/TableFeatures/TableDownload/tableDownload";
import { createAppTheme } from "../src/theme/theme";
import { getEmotionStyles, recordInsertedRules } from "./utils/emotionStyles";

const BUTTON_NAME = "Download TSV";
const CLASS_NAME = "app-class";
const THEME = createAppTheme();
const BP_DOWN_SM = `${THEME.breakpoints.down("sm")} &`;

recordInsertedRules();

/**
 * Returns a table stub with the given download setting and a mocked `downloadData`.
 * @param enableTableDownload - Whether the table's download is enabled.
 * @returns The table stub and its `downloadData` mock.
 */
function getTable(enableTableDownload: boolean): {
  downloadData: jest.Mock<() => void>;
  table: Table<RowData>;
} {
  const downloadData = jest.fn<() => void>();
  const table = {
    downloadData,
    options: { enableTableDownload },
  } as unknown as Table<RowData>;
  return { downloadData, table };
}

/**
 * Renders TableDownload for the given table.
 * @param table - Table stub.
 */
function renderTableDownload(table: Table<RowData>): void {
  render(
    <ThemeProvider theme={THEME}>
      <TableDownload className={CLASS_NAME} table={table} />
    </ThemeProvider>,
  );
}

describe("TableDownload", () => {
  it("renders the button with the table download class name and the caller's class name", () => {
    renderTableDownload(getTable(true).table);

    const button = screen.getByRole("button", { name: BUTTON_NAME });
    expect(button.classList).toContain(TABLE_DOWNLOAD_CLASS_NAME);
    expect(button.classList).toContain(CLASS_NAME);
  });

  it("doesn't hide the button below sm", () => {
    renderTableDownload(getTable(true).table);

    const button = screen.getByRole("button", { name: BUTTON_NAME });
    expect(getEmotionStyles(button)[BP_DOWN_SM]?.display).toBeUndefined();
  });

  it("downloads the table's data when clicked", () => {
    const { downloadData, table } = getTable(true);
    renderTableDownload(table);

    fireEvent.click(screen.getByRole("button", { name: BUTTON_NAME }));

    expect(downloadData).toHaveBeenCalledTimes(1);
  });

  it("renders nothing when the table's download is disabled", () => {
    renderTableDownload(getTable(false).table);

    expect(screen.queryByRole("button", { name: BUTTON_NAME })).toBeNull();
  });
});
