import { jest } from "@jest/globals";
import { ThemeProvider } from "@mui/material";
import {
  createColumnHelper,
  getCoreRowModel,
  useReactTable,
} from "@tanstack/react-table";
import { render } from "@testing-library/react";
import { JSX } from "react";
import { ROW_PREVIEW } from "../src/components/Table/features/RowPreview/constants";
import {
  VIRTUALIZATION,
  VIRTUALIZATION_SCROLL_ELEMENT,
} from "../src/components/Table/features/Virtualization/constants";
import type { VirtualizationScrollElement } from "../src/components/Table/features/Virtualization/types";
import { EXPLORE_MODE } from "../src/hooks/useExploreMode/types";
import { createAppTheme } from "../src/theme/theme";

interface Row {
  name: string;
}

const COLUMNS = [
  createColumnHelper<Row>().accessor("name", { header: "Name" }),
];
const DATA: Row[] = [{ name: "a" }];

jest.unstable_mockModule("../src/hooks/useExploreMode/useExploreMode", () => ({
  useExploreMode: jest.fn(() => EXPLORE_MODE.CS_FETCH_CS_FILTERING),
}));
jest.unstable_mockModule("../src/hooks/useExploreState", () => ({
  useExploreState: jest.fn(() => ({
    exploreDispatch: jest.fn(),
    exploreState: { paginationState: { currentPage: 1, pages: 1 } },
  })),
}));
jest.unstable_mockModule(
  "../src/components/Table/components/TableToolbar/tableToolbar",
  () => ({ TableToolbar: (): null => null }),
);

const { Table } = await import("../src/components/Table/table");

/**
 * Renders the explore table, its rows virtualized against the given scroll element.
 * @param props - Props.
 * @param props.scrollElement - The table's `virtualizationScrollElement`.
 * @returns The table.
 */
function TestTable({
  scrollElement,
}: {
  scrollElement: VirtualizationScrollElement;
}): JSX.Element {
  const table = useReactTable<Row>({
    _features: [ROW_PREVIEW, VIRTUALIZATION],
    columns: COLUMNS,
    data: DATA,
    enableVirtualization: true,
    getCoreRowModel: getCoreRowModel(),
    virtualizationScrollElement: scrollElement,
  });
  return (
    <ThemeProvider theme={createAppTheme()}>
      <Table
        listView={{ disablePagination: true }}
        loading={false}
        table={table}
      />
    </ThemeProvider>
  );
}

describe("Table layout", () => {
  it("renders a pinned copy of the column head when the rows virtualize against the page", () => {
    const { container } = render(
      <TestTable scrollElement={VIRTUALIZATION_SCROLL_ELEMENT.PAGE} />,
    );
    expect(
      container.querySelector("[aria-hidden='true'] table"),
    ).not.toBeNull();
  });

  it("renders no pinned copy of the column head when the rows virtualize against the table's own scroll box, and keeps the scroll wrapper", () => {
    const { container } = render(
      <TestTable scrollElement={VIRTUALIZATION_SCROLL_ELEMENT.TABLE} />,
    );
    expect(container.querySelector("[aria-hidden='true'] table")).toBeNull();
    // The scroll wrapper sits between the table container and the rendered output.
    expect(
      container.querySelector(".MuiTableContainer-root")?.parentElement,
    ).not.toBe(container);
  });

  it("measures the pinned head copy's height, and tracks the table's column widths, when the copy appears after the table first renders", () => {
    const observe = jest.fn();
    jest.spyOn(globalThis, "ResizeObserver").mockImplementation(
      () =>
        ({
          disconnect: jest.fn(),
          observe,
          unobserve: jest.fn(),
        }) as unknown as ResizeObserver,
    );
    const { container, rerender } = render(
      <TestTable scrollElement={VIRTUALIZATION_SCROLL_ELEMENT.TABLE} />,
    );
    rerender(<TestTable scrollElement={VIRTUALIZATION_SCROLL_ELEMENT.PAGE} />);
    const stickyHead = container.querySelector("[aria-hidden='true'] > div");
    expect(stickyHead).not.toBeNull();
    expect(observe).toHaveBeenCalledWith(stickyHead);
    // The copy's column widths follow the table's own columns.
    expect(observe).toHaveBeenCalledWith(
      container.querySelector(".MuiTableContainer-root table"),
    );
  });
});
