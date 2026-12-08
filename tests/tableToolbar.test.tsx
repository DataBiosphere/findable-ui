import { jest } from "@jest/globals";
import { ThemeProvider } from "@mui/material";
import type { Table } from "@tanstack/react-table";
import { render } from "@testing-library/react";
import { createAppTheme } from "../src/theme/theme";
import { getEmotionStyles, recordInsertedRules } from "./utils/emotionStyles";

// The toolbar's controls are stubbed: this test covers the toolbar's own layout.
jest.unstable_mockModule("../src/hooks/useExploreState", () => ({
  useExploreState: jest.fn(() => ({
    exploreState: {
      paginationState: { currentPage: 1, pageSize: 25, pages: 1, rows: 10 },
    },
  })),
}));
jest.unstable_mockModule(
  "../src/components/Index/components/EntityView/components/controls/ViewToggle/viewToggle",
  () => ({ ViewToggle: (): null => null }),
);
jest.unstable_mockModule(
  "../src/components/Table/components/PaginationSummary/paginationSummary",
  () => ({ PaginationSummary: (): null => null }),
);
jest.unstable_mockModule(
  "../src/components/Table/components/TableFeatures/TableDownload/tableDownload",
  () => ({ TableDownload: (): null => null }),
);
jest.unstable_mockModule(
  "../src/components/Table/components/TableToolbar/components/ColumnGrouping/columnGrouping",
  () => ({ ColumnGrouping: (): null => null }),
);
jest.unstable_mockModule(
  "../src/components/Table/components/TableToolbar/components/ColumnVisibility/columnVisibility",
  () => ({ ColumnVisibility: (): null => null }),
);
jest.unstable_mockModule(
  "../src/components/Table/components/TableToolbar/components/ColumnVisibilityPresets/columnVisibilityPresets",
  () => ({ ColumnVisibilityPresets: (): null => null }),
);
jest.unstable_mockModule(
  "../src/components/Table/components/TableToolbar/components/RowPreview/rowPreview",
  () => ({ RowPreview: (): null => null }),
);
jest.unstable_mockModule(
  "../src/components/Table/components/TableToolbar/components/RowSelection/rowSelection",
  () => ({ RowSelection: (): null => null }),
);

const { TableToolbar } =
  await import("../src/components/Table/components/TableToolbar/tableToolbar");

// A table with no row selected.
const TABLE = {
  getIsAllPageRowsSelected: () => false,
  getIsSomePageRowsSelected: () => false,
  getSelectedRowModel: () => ({ rows: [] }),
} as unknown as Table<unknown>;

recordInsertedRules();

describe("TableToolbar", () => {
  it("should centre each grid's items, with a gap of 6 spacing units on the left and 2 on the right", () => {
    const { container } = render(
      <ThemeProvider theme={createAppTheme()}>
        <TableToolbar tableInstance={TABLE} />
      </ThemeProvider>,
    );
    const [left, right] = container.querySelectorAll(".MuiGrid-container");

    expect(getEmotionStyles(left)["&"]).toMatchObject({
      "align-items": "center",
      gap: "calc(6 * var(--spacing))",
    });
    expect(getEmotionStyles(right)["&"]).toMatchObject({
      "align-items": "center",
      gap: "calc(2 * var(--spacing))",
    });
  });
});
