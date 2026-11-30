import { composeStories } from "@storybook/react";
import {
  createColumnHelper,
  getCoreRowModel,
  getSortedRowModel,
  InitialTableState,
  TableOptions,
  useReactTable,
} from "@tanstack/react-table";
import { fireEvent, render, screen } from "@testing-library/react";
import { JSX } from "react";
import { TableHead } from "../src/components/Table/components/TableHead/tableHead";
import * as tableCellStories from "../src/contracts/mui/TableCell/stories/tableCell.stories";
import * as tableSortLabelStories from "../src/contracts/mui/TableSortLabel/stories/tableSortLabel.stories";

interface Row {
  name: string;
  organism: string;
}

const columnHelper = createColumnHelper<Row>();
const COLUMNS = [
  columnHelper.accessor("name", { header: "Name" }),
  columnHelper.accessor("organism", { header: "Organism" }),
];

const { ALL_COMBINATIONS: TABLE_CELL_ALL_COMBINATIONS } =
  composeStories(tableCellStories);
const { ALL_COMBINATIONS: TABLE_SORT_LABEL_ALL_COMBINATIONS } = composeStories(
  tableSortLabelStories,
);

/**
 * Renders a sortable, multi-sortable table's head, with shift-click adding a sort.
 * @param props - Component props.
 * @param props.initialState - Initial table state.
 * @returns The table head, in a table.
 */
function SortableHead({
  initialState,
}: {
  initialState?: InitialTableState;
}): JSX.Element {
  const table = useReactTable<Row>({
    columns: COLUMNS,
    data: [
      { name: "a", organism: "Homo sapiens" },
      { name: "b", organism: "Mus musculus" },
    ],
    enableMultiSort: true,
    enableSortingInteraction: true,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    initialState,
    isMultiSortEvent: (e: unknown) => (e as MouseEvent).shiftKey,
  } as TableOptions<Row>);
  return (
    <table>
      <TableHead tableInstance={table} />
    </table>
  );
}

/**
 * Returns each column header's `aria-sort`, in column order.
 * @returns Each header's `aria-sort`, or null when unset.
 */
function getAriaSorts(): (string | null)[] {
  return screen
    .getAllByRole("columnheader")
    .map((th) => th.getAttribute("aria-sort"));
}

describe("TableHead aria-sort", () => {
  it("sets aria-sort on no header when nothing is sorted", () => {
    render(<SortableHead />);
    expect(getAriaSorts()).toEqual([null, null]);
  });

  it("sets aria-sort on the sorted header to match the sort, and moves it with the sort", () => {
    render(<SortableHead />);
    fireEvent.click(screen.getByRole("button", { name: "Name" }));
    expect(getAriaSorts()).toEqual(["ascending", null]);
    fireEvent.click(
      screen.getByRole("button", { name: "Name sorted ascending" }),
    );
    expect(getAriaSorts()).toEqual(["descending", null]);
    fireEvent.click(screen.getByRole("button", { name: "Organism" }));
    expect(getAriaSorts()).toEqual([null, "ascending"]);
  });

  // The sort label's hidden text announces the sort when the label is focused.
  it("names the primary sort's label with its direction, and no other label", () => {
    render(<SortableHead />);
    fireEvent.click(screen.getByRole("button", { name: "Name" }));
    expect(
      screen.getByRole("button", { name: "Name sorted ascending" }),
    ).toBeTruthy();
    expect(screen.getByRole("button", { name: "Organism" })).toBeTruthy();
    fireEvent.click(
      screen.getByRole("button", { name: "Name sorted ascending" }),
    );
    expect(
      screen.getByRole("button", { name: "Name sorted descending" }),
    ).toBeTruthy();
  });

  it("sets aria-sort and the label's direction on the primary sort only under multi-sort", () => {
    render(<SortableHead />);
    fireEvent.click(screen.getByRole("button", { name: "Organism" }));
    fireEvent.click(screen.getByRole("button", { name: "Name" }), {
      shiftKey: true,
    });
    expect(getAriaSorts()).toEqual([null, "ascending"]);
    expect(screen.getByRole("button", { name: "Name" })).toBeTruthy();
    expect(
      screen.getByRole("button", { name: "Organism sorted ascending" }),
    ).toBeTruthy();
  });

  // The grouped column is the primary sort and has no header cell.
  it("sets aria-sort and the label's direction on no header while the grouped column is the primary sort", () => {
    render(
      <SortableHead
        initialState={{
          grouping: ["organism"],
          sorting: [
            { desc: false, id: "organism" },
            { desc: false, id: "name" },
          ],
        }}
      />,
    );
    expect(getAriaSorts()).toEqual([null]);
    expect(screen.getByRole("button", { name: "Name" })).toBeTruthy();
  });

  it("sets aria-sort on the sorted head cells of the mui/TableCell stories", () => {
    render(<TABLE_CELL_ALL_COMBINATIONS />);
    const sorted = screen
      .getAllByRole("columnheader")
      .filter((th) => th.hasAttribute("aria-sort"));
    expect(sorted.map((th) => th.textContent)).toEqual([
      "Name (medium)",
      "Name (small)",
    ]);
    sorted.forEach((th) =>
      expect(th.getAttribute("aria-sort")).toBe("descending"),
    );
  });

  it("sets aria-sort on the first active head cell of the mui/TableSortLabel stories", () => {
    render(<TABLE_SORT_LABEL_ALL_COMBINATIONS />);
    const sorted = screen
      .getAllByRole("columnheader")
      .filter((th) => th.hasAttribute("aria-sort"));
    expect(sorted.map((th) => th.textContent)).toEqual(["Active asc"]);
    expect(sorted[0].getAttribute("aria-sort")).toBe("ascending");
  });
});
