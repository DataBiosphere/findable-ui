import { jest } from "@jest/globals";
import {
  ColumnDef,
  getCoreRowModel,
  getFilteredRowModel,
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
  rowPreviewView?: ComponentsConfig;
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

const { RowPreview } =
  await import("../src/components/Table/components/TableToolbar/components/RowPreview/rowPreview");
const { ROW_PREVIEW } =
  await import("../src/components/Table/features/RowPreview/constants");

const COLUMNS: ColumnDef<Item>[] = [{ accessorKey: "name" }];

const DATA: Item[] = [{ name: "Alpha" }, { name: "Beta" }];

const ROW_PREVIEW_VIEW = [{ component: (): null => null }] as ComponentsConfig;

let previewFirstRow: () => void;
let closePreview: () => void;

/**
 * A filterable table with the row preview feature and its row preview.
 * @param props - Component props.
 * @param props.globalFilter - Global filter.
 * @param props.rowPreviewView - Row preview view.
 * @returns The row preview.
 */
function PreviewTable({
  globalFilter,
  rowPreviewView,
}: PreviewTableProps): JSX.Element {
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
  return <RowPreview rowPreviewView={rowPreviewView} tableInstance={table} />;
}

describe("RowPreview", () => {
  it("gives the row preview view the previewed row, and keeps it while the preview closes after a filter removes it", () => {
    const { rerender } = render(
      <PreviewTable rowPreviewView={ROW_PREVIEW_VIEW} />,
    );
    expect(screen.queryByTestId("previewed")).toBeNull();

    act(() => previewFirstRow());
    expect(screen.getByTestId("previewed").textContent).toBe("Alpha");

    rerender(
      <PreviewTable globalFilter="Beta" rowPreviewView={ROW_PREVIEW_VIEW} />,
    );
    act(() => closePreview());
    expect(screen.getByTestId("previewed").textContent).toBe("Alpha");
  });

  it("renders nothing without a row preview view", () => {
    render(<PreviewTable />);
    act(() => previewFirstRow());
    expect(screen.queryByTestId("previewed")).toBeNull();
  });
});
