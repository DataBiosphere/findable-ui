import {
  createColumnHelper,
  getCoreRowModel,
  getExpandedRowModel,
  getGroupedRowModel,
  useReactTable,
} from "@tanstack/react-table";
import { fireEvent, render, screen, within } from "@testing-library/react";
import { JSX } from "react";
import { CollapsableCell } from "../src/components/Table/components/TableCell/components/CollapsableCell/collapsableCell";
import { ARIA_LABEL } from "../src/components/Table/components/TableCell/components/CollapsableCell/constants";
import { ROW_DISCLOSURE } from "../src/components/Table/features/RowDisclosure/constants";

interface RowData {
  name: string;
  organism: string;
}

const ROWS: RowData[] = [
  { name: "Sample 123", organism: "Homo sapiens" },
  { name: "Sample 456", organism: "Mus musculus" },
];

// One group of three sub-rows, grouped by organism.
const GROUPED_ROWS: RowData[] = [
  { name: "Sample 1", organism: "Homo sapiens" },
  { name: "Sample 2", organism: "Homo sapiens" },
  { name: "Sample 3", organism: "Homo sapiens" },
];

// The first rendered row, counted from one.
const TOGGLE_NAME = `${ARIA_LABEL.ROW_DETAILS}: 1`;

const columnHelper = createColumnHelper<RowData>();

const COLUMNS = [
  columnHelper.accessor("name", {
    header: "Name",
    meta: { columnPinned: true },
  }),
  columnHelper.accessor("organism", { header: "Organism" }),
];

/**
 * Expands the first rendered row and returns its collapsed contents.
 * @returns The first row's collapsed contents element.
 */
function expandFirstRow(): HTMLElement {
  const toggle = screen.getByRole("button", { name: TOGGLE_NAME });
  fireEvent.click(toggle);
  return document.getElementById(
    toggle.getAttribute("aria-controls") as string,
  ) as HTMLElement;
}

/**
 * Renders a collapsable cell per group row of a table grouped by organism,
 * skipping sub-rows as the explore view's stacked layout does.
 * @param props - Component props.
 * @param props.hideGroupedColumn - Whether to hide the grouped organism column.
 * @returns Collapsable cells under test.
 */
function GroupedTestCell({
  hideGroupedColumn = false,
}: {
  hideGroupedColumn?: boolean;
}): JSX.Element {
  const table = useReactTable<RowData>({
    _features: [ROW_DISCLOSURE],
    autoResetPageIndex: false, // Grouping otherwise queues a page reset outside act().
    columns: COLUMNS,
    data: GROUPED_ROWS,
    getCoreRowModel: getCoreRowModel(),
    getExpandedRowModel: getExpandedRowModel(),
    getGroupedRowModel: getGroupedRowModel(),
    initialState: {
      columnVisibility: { organism: !hideGroupedColumn },
      grouping: ["organism"],
    },
  });
  return (
    <table>
      <tbody>
        {table
          .getRowModel()
          .rows.filter((row) => row.depth === 0)
          .map((row, position) => (
            <tr key={row.id}>
              <CollapsableCell position={position} row={row} />
            </tr>
          ))}
      </tbody>
    </table>
  );
}

/**
 * Renders a collapsable cell per row, with row disclosure driven by the table's
 * own state so the toggle round-trips as it does in an app. The cell renders a
 * `td`, so it is wrapped in table markup to keep the DOM valid. The table's
 * `expanded` and `rowDisclosure` state are written out after the table.
 * @param props - Component props.
 * @param props.isDisabled - Whether the row toggles are disabled.
 * @param props.subset - Whether to render only the rows after the first, as a mini-table would.
 * @param props.withoutRowDisclosure - Whether to leave the `ROW_DISCLOSURE` feature out of the table.
 * @returns Collapsable cells under test.
 */
function TestCell({
  isDisabled = false,
  subset = false,
  withoutRowDisclosure = false,
}: {
  isDisabled?: boolean;
  subset?: boolean;
  withoutRowDisclosure?: boolean;
}): JSX.Element {
  const table = useReactTable<RowData>({
    _features: withoutRowDisclosure ? [] : [ROW_DISCLOSURE],
    columns: COLUMNS,
    data: ROWS,
    getCoreRowModel: getCoreRowModel(),
    getExpandedRowModel: getExpandedRowModel(),
    getRowCanExpand: () => true,
  });
  const { expanded, rowDisclosure } = table.getState();
  return (
    <>
      <table>
        <tbody>
          {(subset
            ? table.getRowModel().rows.slice(1)
            : table.getRowModel().rows
          ).map((row, position) => (
            <tr key={row.id}>
              <CollapsableCell
                isDisabled={isDisabled || !(row.getCanDisclose?.() ?? false)}
                position={position}
                row={row}
              />
            </tr>
          ))}
        </tbody>
      </table>
      <output data-testid="expanded">{JSON.stringify(expanded)}</output>
      <output data-testid="row-disclosure">
        {JSON.stringify(rowDisclosure)}
      </output>
    </>
  );
}

/**
 * Returns the MUI Collapse that holds the given text.
 * @param text - Text within the collapse.
 * @returns The collapse element.
 */
function getCollapse(text: string): HTMLElement {
  return screen.getByText(text).closest(".MuiCollapse-root") as HTMLElement;
}

describe("CollapsableCell", () => {
  it("should start a card closed and open it through row disclosure, leaving expanded unchanged", () => {
    render(<TestCell />);
    const toggle = screen.getByRole("button", { name: TOGGLE_NAME });
    expect(getCollapse(ROWS[0].organism).classList).toContain(
      "MuiCollapse-hidden",
    );

    fireEvent.click(toggle);

    expect(toggle.getAttribute("aria-expanded")).toBe("true");
    expect(screen.getByTestId("row-disclosure").textContent).toBe(
      JSON.stringify({ "0": true }),
    );
    expect(screen.getByTestId("expanded").textContent).toBe("{}");

    fireEvent.click(toggle);

    expect(toggle.getAttribute("aria-expanded")).toBe("false");
    expect(screen.getByTestId("row-disclosure").textContent).toBe(
      JSON.stringify({ "0": false }),
    );
  });

  // Without the feature there is no state to open or close a card with, so
  // every card stays closed and offers no toggle.
  it("should keep every card closed and disable its toggle on a table without row disclosure", () => {
    render(<TestCell withoutRowDisclosure />);
    for (const { organism } of ROWS) {
      expect(getCollapse(organism).classList).not.toContain(
        "MuiCollapse-entered",
      );
    }
    for (const toggle of screen.getAllByRole("button")) {
      expect(toggle.hasAttribute("disabled")).toBe(true);
      expect(toggle.hasAttribute("aria-expanded")).toBe(false);
    }
  });

  it("should name the row toggle after the row's number", () => {
    render(<TestCell />);
    expect(screen.getByRole("button", { name: TOGGLE_NAME })).not.toBeNull();
  });

  // The point of numbering: a bare "Row details" on every row is
  // indistinguishable in a screen reader's element list.
  it("should give every row's toggle a distinct name", () => {
    render(<TestCell />);
    const names = screen
      .getAllByRole("button")
      .map((button) => button.getAttribute("aria-label"));
    expect(names).toHaveLength(ROWS.length);
    expect(new Set(names).size).toBe(ROWS.length);
  });

  // A mini-table renders a subset of the table's rows, whose `row.index` is
  // their position in the whole dataset. The name should count what is
  // rendered, so the caller's render position wins over `row.index`.
  it("should number the toggle by its rendered position, not row.index", () => {
    render(<TestCell subset />);
    const names = screen
      .getAllByRole("button")
      .map((button) => button.getAttribute("aria-label"));
    expect(names).toEqual([TOGGLE_NAME]);
  });

  // The name must stay put across activation: aria-expanded is what conveys the
  // state, and a name that changes on click moves the target out from under
  // anyone addressing the control by name.
  it("should keep the toggle's name while aria-expanded flips", () => {
    render(<TestCell />);
    const toggle = screen.getByRole("button", { name: TOGGLE_NAME });
    expect(toggle.getAttribute("aria-expanded")).toBe("false");

    fireEvent.click(toggle);

    expect(screen.getByRole("button", { name: TOGGLE_NAME })).toBe(toggle);
    expect(toggle.getAttribute("aria-expanded")).toBe("true");
  });

  // A disabled row cannot open, so advertising a disclosure state or a
  // controlled region would describe an interaction that is not offered.
  it("should omit aria-expanded and aria-controls while the toggle is disabled", () => {
    render(<TestCell isDisabled />);
    const toggle = screen.getByRole("button", { name: TOGGLE_NAME });
    expect(toggle.hasAttribute("aria-expanded")).toBe(false);
    expect(toggle.hasAttribute("aria-controls")).toBe(false);
    expect(toggle.hasAttribute("disabled")).toBe(true);
  });

  // Collapse keeps its children mounted, so unlike the popup triggers this
  // reference holds in both states.
  it("should point the toggle at the collapsed contents in both states", () => {
    render(<TestCell />);
    const toggle = screen.getByRole("button", { name: TOGGLE_NAME });
    const contentsId = toggle.getAttribute("aria-controls") as string;

    expect(contentsId).toBeTruthy();
    expect(document.getElementById(contentsId)).not.toBeNull();

    fireEvent.click(toggle);

    expect(toggle.getAttribute("aria-controls")).toBe(contentsId);
    expect(document.getElementById(contentsId)).not.toBeNull();
  });

  // Every row renders a toggle, so a shared id would leave them all pointing at
  // the first row's contents.
  it("should give each row's toggle its own contents id", () => {
    render(<TestCell />);
    const [first, second] = screen.getAllByRole("button", {
      name: /^Row details:/,
    });
    expect(first.getAttribute("aria-controls")).not.toBe(
      second.getAttribute("aria-controls"),
    );
  });

  // The pinned cell shows in the summary, so the expanded contents leave it out.
  it("should leave the pinned cell out of an ungrouped row's contents", () => {
    render(<TestCell />);
    const contents = expandFirstRow();

    expect(screen.getAllByText(ROWS[0].name)).toHaveLength(1);
    expect(within(contents).queryByText(ROWS[0].name)).toBeNull();
    expect(within(contents).getByText(ROWS[0].organism)).not.toBeNull();
  });

  // The group's value shows once, in the summary; every sub-row's cell in the
  // grouped column is a placeholder and is left out, not only the first one's.
  it("should leave the grouped column out of every sub-row", () => {
    render(<GroupedTestCell />);
    const contents = expandFirstRow();

    expect(screen.getAllByText("Homo sapiens")).toHaveLength(1);
    expect(within(contents).queryByText("Homo sapiens")).toBeNull();
    for (const { name } of GROUPED_ROWS) {
      expect(within(contents).getByText(name)).not.toBeNull();
    }
  });

  // With the grouped column hidden, the group row's pinned cell is its own
  // name cell, which no sub-row shares, so the first sub-row keeps its name.
  it("should show every sub-row's pinned-column cell when the grouped column is hidden", () => {
    render(<GroupedTestCell hideGroupedColumn />);
    const contents = expandFirstRow();

    for (const { name } of GROUPED_ROWS) {
      expect(within(contents).getByText(name)).not.toBeNull();
    }
  });
});
