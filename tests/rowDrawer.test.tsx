import { ThemeProvider } from "@mui/material";
import {
  ColumnDef,
  getCoreRowModel,
  getFilteredRowModel,
  useReactTable,
} from "@tanstack/react-table";
import {
  fireEvent,
  render,
  screen,
  waitFor,
  within,
} from "@testing-library/react";
import type { JSX } from "react";
import { RowDrawer } from "../src/components/Table/components/TableToolbar/components/RowPreview/components/RowDrawer/rowDrawer";
import { ROW_PREVIEW } from "../src/components/Table/features/RowPreview/constants";
import { useRowPreviewRow } from "../src/components/Table/hooks/UseRowPreviewRow/hook";
import { createAppTheme } from "../src/theme/theme";

interface Item {
  name: string;
}

interface PreviewTableProps {
  data: Item[];
  globalFilter?: string;
}

const COLUMNS: ColumnDef<Item>[] = [{ accessorKey: "name" }];

const DATA: Item[] = [{ name: "Alpha" }, { name: "Beta" }];

/**
 * A table with the row preview feature and a drawer that shows the previewed row's name from `useRowPreviewRow`, as
 * `RowPreview` gives it to an app's preview view.
 * @param props - Component props.
 * @param props.data - Table data.
 * @param props.globalFilter - Global filter.
 * @returns The buttons that open and close the preview, and the drawer.
 */
function PreviewTable({ data, globalFilter }: PreviewTableProps): JSX.Element {
  const table = useReactTable<Item>({
    _features: [ROW_PREVIEW],
    columns: COLUMNS,
    data,
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    state: { globalFilter },
  });
  const row = useRowPreviewRow(table);
  return (
    <ThemeProvider theme={createAppTheme()}>
      <button onClick={() => table.setRowPreview({ 0: true })}>Open</button>
      <button onClick={() => table.toggleRowPreview()}>Close</button>
      <RowDrawer tableInstance={table} title="Preview">
        <p data-testid="previewed">{row?.original.name}</p>
      </RowDrawer>
    </ThemeProvider>
  );
}

/**
 * Renders the table and opens the first row's preview.
 * @returns The render result.
 */
function renderOpenPreview(): ReturnType<typeof render> {
  const rendered = render(<PreviewTable data={DATA} />);
  fireEvent.click(screen.getByRole("button", { name: "Open" }));
  expect(screen.getByTestId("previewed").textContent).toBe("Alpha");
  return rendered;
}

/**
 * Closes the preview, then checks the drawer shows the row while it slides out and unmounts once its exit transition
 * resets the preview.
 */
async function expectRowWhileDrawerCloses(): Promise<void> {
  fireEvent.click(screen.getByRole("button", { name: "Close" }));
  const drawer = screen.getByRole("presentation");
  expect(within(drawer).getByTestId("previewed").textContent).toBe("Alpha");
  await waitFor(() => expect(screen.queryByTestId("previewed")).toBeNull());
}

describe("RowDrawer", () => {
  it("shows the row while it closes after a filter removes the row", async () => {
    const { rerender } = renderOpenPreview();
    rerender(<PreviewTable data={DATA} globalFilter="Beta" />);
    await expectRowWhileDrawerCloses();
  });

  it("shows the row while it closes after new data replaces the row", async () => {
    const { rerender } = renderOpenPreview();
    rerender(<PreviewTable data={[]} />);
    await expectRowWhileDrawerCloses();
  });
});
