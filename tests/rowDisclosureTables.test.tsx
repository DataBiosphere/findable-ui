import { ThemeProvider } from "@mui/material";
import {
  ColumnDef,
  createColumnHelper,
  getCoreRowModel,
  getExpandedRowModel,
  getGroupedRowModel,
  useReactTable,
} from "@tanstack/react-table";
import { fireEvent, render, screen } from "@testing-library/react";
import { JSX } from "react";
import { CORE_OPTIONS } from "../src/components/DataDictionary/components/Table/options/core/constants";
import { Table as DataDictionaryTable } from "../src/components/DataDictionary/components/Table/table";
import { Table as DetailTable } from "../src/components/Detail/components/Table/table";
import { ARIA_LABEL } from "../src/components/Table/components/TableCell/components/CollapsableCell/constants";
import { CollapsableRows } from "../src/components/Table/components/TableRows/components/CollapsableRows/collapsableRows";
import { ROW_DISCLOSURE } from "../src/components/Table/features/RowDisclosure/constants";
import { ROW_PREVIEW } from "../src/components/Table/features/RowPreview/constants";
import { createAppTheme } from "../src/theme/theme";
import { mockMatchMediaMatchesAll } from "./utils/matchMedia";
import { getAllRowsVirtualizer } from "./utils/virtualizer";

interface RowData {
  group: string;
  name: string;
  organism: string;
}

const DATA: RowData[] = [
  { group: "A", name: "Sample 1", organism: "Homo sapiens" },
  { group: "A", name: "Sample 2", organism: "Mus musculus" },
];

const GROUPING = ["group"];

const columnHelper = createColumnHelper<RowData>();

const COLUMNS = [
  columnHelper.accessor("name", {
    header: "Name",
    meta: { columnPinned: true },
  }),
  columnHelper.accessor("organism", { header: "Organism" }),
] as ColumnDef<RowData>[];

const GROUPED_COLUMNS = [
  columnHelper.accessor("group", { header: "Group" }),
  ...COLUMNS,
] as ColumnDef<RowData>[];

const TOGGLE_NAME = `${ARIA_LABEL.ROW_DETAILS}: 1`;

/**
 * Renders the data dictionary's table for one class, from a table built with the data dictionary's core options.
 * @returns The data dictionary table.
 */
function DataDictionaryTestTable(): JSX.Element {
  const table = useReactTable<RowData>({
    ...(CORE_OPTIONS as Pick<
      typeof CORE_OPTIONS,
      "_features" | "getCoreRowModel"
    >),
    autoResetPageIndex: false, // Grouping otherwise queues a page reset outside act().
    columns: GROUPED_COLUMNS,
    data: DATA,
    getExpandedRowModel: getExpandedRowModel(),
    getGroupedRowModel: getGroupedRowModel(),
    initialState: { grouping: GROUPING },
  });
  const [row] = table.getRowModel().rows;
  return <DataDictionaryTable row={row} table={table} />;
}

/**
 * Renders the explore cards with every row in view, from a table with the row disclosure feature.
 * @param props - Props.
 * @param props.enableRowDisclosure - The table's `enableRowDisclosure` option; defaults to the feature's.
 * @returns The explore cards.
 */
function ExploreCardsTestTable({
  enableRowDisclosure,
}: {
  enableRowDisclosure?: boolean;
}): JSX.Element {
  const table = useReactTable<RowData>({
    _features: [ROW_DISCLOSURE, ROW_PREVIEW],
    columns: COLUMNS,
    data: DATA,
    enableRowDisclosure,
    getCoreRowModel: getCoreRowModel(),
  });
  const { rows } = table.getRowModel();
  return (
    <table>
      <tbody>
        <CollapsableRows
          rows={rows}
          tableInstance={table}
          virtualizer={getAllRowsVirtualizer(rows)}
        />
      </tbody>
    </table>
  );
}

/**
 * Clicks the first card's toggle, checking it starts closed and opens.
 */
function expectFirstCardToOpen(): void {
  const toggle = screen.getByRole("button", { name: TOGGLE_NAME });
  expect(toggle.hasAttribute("disabled")).toBe(false);
  expect(toggle.getAttribute("aria-expanded")).toBe("false");

  fireEvent.click(toggle);

  expect(toggle.getAttribute("aria-expanded")).toBe("true");
}

/**
 * Checks the first card's toggle is disabled.
 */
function expectFirstCardToggleDisabled(): void {
  expect(
    screen.getByRole("button", { name: TOGGLE_NAME }).hasAttribute("disabled"),
  ).toBe(true);
}

describe("cards with row disclosure", () => {
  // The memoized card row re-renders only when a compared prop changes, so a
  // card whose open state isn't compared would stay closed after the click.
  it("opens an explore card on its toggle", () => {
    render(<ExploreCardsTestTable />);
    expectFirstCardToOpen();
  });

  it("disables an explore card's toggle when its row can't disclose", () => {
    render(<ExploreCardsTestTable enableRowDisclosure={false} />);
    expectFirstCardToggleDisabled();
  });

  describe("at a narrow width", () => {
    let restoreMatchMedia: () => void;

    beforeEach(() => {
      restoreMatchMedia = mockMatchMediaMatchesAll();
    });

    afterEach(() => {
      restoreMatchMedia();
    });

    it("opens a detail table's card on its toggle", () => {
      render(
        <ThemeProvider theme={createAppTheme()}>
          <DetailTable
            columns={COLUMNS}
            gridTemplateColumns="auto auto auto"
            items={DATA}
          />
        </ThemeProvider>,
      );
      expectFirstCardToOpen();
    });

    it("disables a detail table card's toggle when its row can't disclose", () => {
      render(
        <ThemeProvider theme={createAppTheme()}>
          <DetailTable
            columns={COLUMNS}
            gridTemplateColumns="auto auto auto"
            items={DATA}
            tableOptions={{ enableRowDisclosure: false }}
          />
        </ThemeProvider>,
      );
      expectFirstCardToggleDisabled();
    });

    it("opens a data dictionary table's card on its toggle", () => {
      render(
        <ThemeProvider theme={createAppTheme()}>
          <DataDictionaryTestTable />
        </ThemeProvider>,
      );
      expectFirstCardToOpen();
    });
  });
});
