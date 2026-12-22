import { jest } from "@jest/globals";
import { ThemeProvider } from "@mui/material";
import {
  ColumnDef,
  getCoreRowModel,
  getFilteredRowModel,
  Table as TanStackTable,
  useReactTable,
} from "@tanstack/react-table";
import { act, render, screen } from "@testing-library/react";
import type { JSX } from "react";
import type { ComponentsConfig } from "../src/config/entities";

interface Item {
  name: string;
}

interface PreviewTableProps {
  globalFilter?: string;
}

// Renders the response it gets, so the test sees which row the row preview view gets.
jest.unstable_mockModule(
  "../src/components/ComponentCreator/ComponentCreator",
  () => ({
    ComponentCreator: ({ response }: { response: Item }): JSX.Element => (
      <p data-testid="previewed">{response.name}</p>
    ),
  }),
);
jest.unstable_mockModule("../src/hooks/useExploreMode/useExploreMode", () => ({
  useExploreMode: (): string => "CS_FETCH_CS_FILTERING",
}));
jest.unstable_mockModule("../src/hooks/useExploreState", () => ({
  useExploreState: (): unknown => ({
    exploreDispatch: jest.fn(),
    exploreState: {
      paginationState: { currentPage: 1, pages: 1 },
      tabValue: "items",
    },
  }),
}));
// The table's rows are its row model's rows, without virtualization.
jest.unstable_mockModule(
  "../src/components/Table/hooks/UseVirtualization/hook",
  () => ({
    useVirtualization: ({
      table,
    }: {
      table: TanStackTable<Item>;
    }): unknown => ({
      pageScroll: false,
      rows: table.getRowModel().rows,
      scrollElementRef: { current: null },
      virtualizer: {},
    }),
  }),
);
jest.unstable_mockModule(
  "../src/components/Table/hooks/UseStickyHeadColumns/hook",
  () => ({ useStickyHeadColumns: (): void => undefined }),
);
jest.unstable_mockModule(
  "../src/components/Layout/hooks/UseLayoutHeight/hook",
  () => ({ useLayoutHeight: (): unknown => ({ ref: jest.fn() }) }),
);
jest.unstable_mockModule(
  "../src/components/Table/components/TableToolbar/tableToolbar",
  () => ({ TableToolbar: (): null => null }),
);
jest.unstable_mockModule(
  "../src/components/Table/components/TableBody/tableBody",
  () => ({ TableBody: (): null => null }),
);
jest.unstable_mockModule(
  "../src/components/Table/components/TableHead/tableHead",
  () => ({ TableHead: (): null => null }),
);
jest.unstable_mockModule(
  "../src/components/Table/components/TablePagination/tablePagination",
  () => ({ TablePagination: (): null => null }),
);

const { Table } = await import("../src/components/Table/table");
const { ROW_PREVIEW } =
  await import("../src/components/Table/features/RowPreview/constants");
const { createAppTheme } = await import("../src/theme/theme");

const COLUMNS: ColumnDef<Item>[] = [{ accessorKey: "name" }];

const DATA: Item[] = [{ name: "Alpha" }, { name: "Beta" }];

const LIST_VIEW = {
  rowPreviewView: [{ component: (): null => null }] as ComponentsConfig,
};

let previewFirstRow: () => void;
let closePreview: () => void;

/**
 * A filterable table with the row preview feature, rendered by `Table` with a row preview view.
 * @param props - Component props.
 * @param props.globalFilter - Global filter.
 * @returns The table.
 */
function PreviewTable({ globalFilter }: PreviewTableProps): JSX.Element {
  const table = useReactTable<Item>({
    _features: [ROW_PREVIEW],
    columns: COLUMNS,
    data: DATA,
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getRowId: (item) => item.name,
    state: { globalFilter },
  });
  previewFirstRow = (): void => table.setRowPreview({ Alpha: true });
  closePreview = (): void => table.toggleRowPreview();
  return (
    <ThemeProvider theme={createAppTheme()}>
      <Table listView={LIST_VIEW} loading={false} table={table} />
    </ThemeProvider>
  );
}

describe("Table row preview", () => {
  it("keeps the previewed row while the preview closes after a filter removes every row", () => {
    const { rerender } = render(<PreviewTable />);
    act(() => previewFirstRow());
    expect(screen.getByTestId("previewed").textContent).toBe("Alpha");

    rerender(<PreviewTable globalFilter="Gamma" />);
    act(() => closePreview());
    expect(screen.getByText("No Results found")).toBeTruthy();
    expect(screen.getByTestId("previewed").textContent).toBe("Alpha");
  });
});
