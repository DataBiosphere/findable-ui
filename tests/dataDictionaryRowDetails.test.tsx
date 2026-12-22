import { jest } from "@jest/globals";
import { ThemeProvider } from "@mui/material";
import type {
  ColumnDef,
  ColumnFiltersState,
  TableOptions,
} from "@tanstack/react-table";
import { fireEvent, render, screen, within } from "@testing-library/react";
import { Activity, JSX } from "react";
import type { Class } from "../src/common/entities";
import { getEmotionStyles, recordInsertedRules } from "./utils/emotionStyles";
import { MatchMediaMock, mockMatchMedia } from "./utils/matchMedia";

const DICTIONARY = "test-dictionary";

interface TableState {
  columnFilters: ColumnFiltersState;
  globalFilter: string;
  grouping: string[];
}

const INITIAL_STATE: TableState = {
  columnFilters: [],
  globalFilter: "",
  grouping: ["classKey"],
};

// The dictionary's state, as the data dictionary state provider holds it; a test changes it, then rerenders.
let tableState: TableState = INITIAL_STATE;

jest.unstable_mockModule(
  "../src/providers/dataDictionaryState/hooks/UseDataDictionaryState/hook",
  () => ({
    useDataDictionaryState: jest.fn(() => ({
      dataDictionaryDispatch: jest.fn(),
      dataDictionaryState: {
        dictionaries: { [DICTIONARY]: { state: tableState } },
      },
    })),
  }),
);
jest.unstable_mockModule("../src/providers/dataDictionary/hook", () => ({
  useDataDictionary: jest.fn(() => ({ dictionary: DICTIONARY })),
}));

// Record Emotion's rules before any render inserts them.
recordInsertedRules();

const { createAppTheme } = await import("../src/theme/theme");
const { useTable } =
  await import("../src/components/DataDictionary/components/Table/hook");
const { Table } =
  await import("../src/components/DataDictionary/components/Table/table");

interface Field {
  classKey?: string;
  description: string;
  name: string;
}

const CLASSES: Class<Field>[] = [
  {
    attributes: [
      { description: "First field.", name: "Sample 1" },
      { description: "Second field.", name: "Sample 2" },
    ],
    description: "Samples.",
    name: "sample",
    title: "Sample",
  },
];

const COLUMNS: ColumnDef<Field>[] = [
  { accessorKey: "classKey", header: "Class" },
  { accessorKey: "name", header: "Name", meta: { columnPinned: true } },
  { accessorKey: "description", header: "Description" },
];

// The unfold icon's path starts with this; the chevron is MUI's KeyboardArrowRightRounded.
const UNFOLD_ICON_PATH = /^M6\.1686/;
const CHEVRON_TEST_ID = "KeyboardArrowRightRoundedIcon";

const OPEN_ROW_BACKGROUND = "#f8fbfd";
const PREVIEW_ROW_BACKGROUND = "var(--palette-primary-lightest)";

const THEME = createAppTheme();

// The options TanStack needs for a row to expand.
const EXPANDING_OPTIONS = [
  "enableExpanding",
  "getExpandedRowModel",
  "getRowCanExpand",
];

interface DictionaryTableProps {
  enableRowPreview?: boolean;
  initialRowDisclosure?: Record<string, boolean>;
  onRender?: () => void;
}

/**
 * Renders the data dictionary's table for its one class, built with `useTable`, and writes the table's open state into an output.
 * @param props - Component props.
 * @param props.enableRowPreview - The dictionary's enableRowPreview table option.
 * @param props.initialRowDisclosure - Rows the table's initial state opens.
 * @param props.onRender - Called on each render.
 * @returns The table and its state.
 */
function DictionaryTable({
  enableRowPreview,
  initialRowDisclosure,
  onRender,
}: DictionaryTableProps): JSX.Element {
  onRender?.();
  const table = useTable<Field>(DICTIONARY, CLASSES, {
    columns: COLUMNS,
    enableRowPreview,
    // A row preview needs row ids that name their record, as apps set them.
    getRowId: (field) => field.name,
    ...(initialRowDisclosure && {
      initialState: { rowDisclosure: initialRowDisclosure },
    }),
  } as Omit<TableOptions<Field>, "data" | "getCoreRowModel">);
  const [group] = table.getGroupedRowModel().rows;
  const [firstRow] = group.getLeafRows();
  const { rowDisclosure, rowPreview } = table.getState();
  return (
    <ThemeProvider theme={THEME}>
      <Table row={group} table={table} />
      <output data-testid="state">
        {JSON.stringify({
          expandingOptions: EXPANDING_OPTIONS.filter(
            (option) => option in table.options,
          ),
          isExpanded: firstRow.getIsExpanded(),
          previewRowId: table.getRowPreviewRow()?.id,
          rowDisclosure,
          rowPreview,
        })}
      </output>
    </ThemeProvider>
  );
}

/**
 * Returns the table's open state, as the output writes it.
 * @returns The open state.
 */
function getState(): {
  expandingOptions: string[];
  isExpanded: boolean;
  previewRowId?: string;
  rowDisclosure: Record<string, boolean>;
  rowPreview?: Record<string, boolean>;
} {
  return JSON.parse(screen.getByTestId("state").textContent ?? "");
}

/**
 * Returns the desktop table row that shows the given field name.
 * @param name - Field name.
 * @returns The table row.
 */
function getRow(name: string): HTMLElement {
  const row = screen.getByText(name).closest("tr");
  if (!row) throw new Error(`No table row shows ${name}`);
  return row;
}

/**
 * Returns the styles the row's own styled component sets with its `&&` rule, which holds the cursor and the open and preview background colours.
 * @param row - Table row.
 * @returns The row's own styles.
 */
function getRowStyles(row: HTMLElement): Record<string, string> {
  const styles = getEmotionStyles(row);
  const key = Object.keys(styles).find((selector) =>
    /^&\.css-[\w-]+$/.test(selector),
  );
  if (!key) throw new Error("The row has no styles of its own");
  return styles[key];
}

/**
 * Returns the ids of the open rows in a row state.
 * @param state - Row disclosure or row preview state; `resetRowPreview` leaves the row preview state undefined.
 * @returns The ids whose value is true.
 */
function openIds(state: Record<string, boolean> | undefined): string[] {
  if (!state) return [];
  return Object.keys(state).filter((id) => state[id]);
}

describe("data dictionary row details", () => {
  let matchMedia: MatchMediaMock;

  afterEach(() => {
    matchMedia.restore();
    tableState = INITIAL_STATE;
  });

  describe("by default", () => {
    it("discloses a desktop row on click and closes it on a second click, without expanding it", () => {
      matchMedia = mockMatchMedia(false);
      render(<DictionaryTable />);

      // The class shows above the table, not in each row's grouped column.
      expect(within(getRow("Sample 1")).queryByText("sample")).toBeNull();

      fireEvent.click(getRow("Sample 1"));
      expect(openIds(getState().rowDisclosure)).toHaveLength(1);
      expect(getState().isExpanded).toBe(false);

      fireEvent.click(getRow("Sample 1"));
      expect(openIds(getState().rowDisclosure)).toHaveLength(0);
    });

    it("gives a desktop row a pointer cursor, and the open background colour once disclosed", () => {
      matchMedia = mockMatchMedia(false);
      render(<DictionaryTable />);
      expect(getRowStyles(getRow("Sample 1")).cursor).toBe("pointer");
      expect(getRowStyles(getRow("Sample 1"))["background-color"]).not.toBe(
        OPEN_ROW_BACKGROUND,
      );

      fireEvent.click(getRow("Sample 1"));
      expect(getRowStyles(getRow("Sample 1"))["background-color"]).toBe(
        OPEN_ROW_BACKGROUND,
      );
    });

    it("keeps a card opened on a phone open after the screen widens, and closes it with one click", () => {
      matchMedia = mockMatchMedia(true);
      const { rerender } = render(<DictionaryTable />);
      fireEvent.click(screen.getByRole("button", { name: "Row details: 1" }));
      expect(openIds(getState().rowDisclosure)).toHaveLength(1);

      matchMedia.setMatches(false);
      rerender(<DictionaryTable />);
      expect(
        screen.queryByRole("button", { name: "Row details: 1" }),
      ).toBeNull();
      expect(openIds(getState().rowDisclosure)).toHaveLength(1);
      expect(getRowStyles(getRow("Sample 1"))["background-color"]).toBe(
        OPEN_ROW_BACKGROUND,
      );

      fireEvent.click(getRow("Sample 1"));
      expect(openIds(getState().rowDisclosure)).toHaveLength(0);
    });

    it("shows the unfold icon on a phone card's toggle", () => {
      matchMedia = mockMatchMedia(true);
      render(<DictionaryTable />);
      const toggle = screen.getByRole("button", { name: "Row details: 1" });
      expect(toggle.querySelector("path")?.getAttribute("d")).toMatch(
        UNFOLD_ICON_PATH,
      );
      expect(screen.queryByTestId(CHEVRON_TEST_ID)).toBeNull();
    });
  });

  describe("with enableRowPreview", () => {
    it("previews a desktop row on click, moves the preview to another row, and discloses nothing", () => {
      matchMedia = mockMatchMedia(false);
      render(<DictionaryTable enableRowPreview />);

      fireEvent.click(getRow("Sample 1"));
      const [first] = openIds(getState().rowPreview);
      expect(first).toBeDefined();
      expect(getRowStyles(getRow("Sample 1"))["background-color"]).toBe(
        PREVIEW_ROW_BACKGROUND,
      );

      fireEvent.click(getRow("Sample 2"));
      const previewed = openIds(getState().rowPreview);
      expect(previewed).toHaveLength(1);
      expect(previewed[0]).not.toBe(first);
      expect(openIds(getState().rowDisclosure)).toHaveLength(0);
    });

    it("shows a chevron on a phone row's toggle that previews the row without opening it in place", () => {
      matchMedia = mockMatchMedia(true);
      render(<DictionaryTable enableRowPreview />);
      const toggle = screen.getByRole("button", { name: "Row details: 1" });
      expect(
        toggle.querySelector(`[data-testid="${CHEVRON_TEST_ID}"]`),
      ).not.toBeNull();
      expect(toggle.getAttribute("aria-expanded")).toBe("false");

      fireEvent.click(toggle);
      expect(openIds(getState().rowPreview)).toHaveLength(1);
      expect(toggle.getAttribute("aria-expanded")).toBe("true");
      expect(openIds(getState().rowDisclosure)).toHaveLength(0);
      // The row's other cells are not rendered in place.
      expect(screen.queryByText("First field.")).toBeNull();
    });
  });

  describe("on a search or filter change", () => {
    it("closes a disclosed row when the search text changes", () => {
      matchMedia = mockMatchMedia(false);
      const { rerender } = render(<DictionaryTable />);
      fireEvent.click(getRow("Sample 1"));
      expect(openIds(getState().rowDisclosure)).toHaveLength(1);

      tableState = { ...tableState, globalFilter: "Sample" };
      rerender(<DictionaryTable />);
      expect(openIds(getState().rowDisclosure)).toHaveLength(0);
    });

    it("closes a row the table's initial state opens when the search text changes", () => {
      matchMedia = mockMatchMedia(false);
      const { rerender } = render(
        <DictionaryTable initialRowDisclosure={{ "Sample 1": true }} />,
      );
      expect(openIds(getState().rowDisclosure)).toEqual(["Sample 1"]);

      tableState = { ...tableState, globalFilter: "Sample" };
      rerender(<DictionaryTable initialRowDisclosure={{ "Sample 1": true }} />);
      expect(openIds(getState().rowDisclosure)).toHaveLength(0);
    });

    it("closes the preview when a column filter changes, keeping the row for a closing panel", () => {
      matchMedia = mockMatchMedia(false);
      const { rerender } = render(<DictionaryTable enableRowPreview />);
      fireEvent.click(getRow("Sample 1"));
      const [previewed] = openIds(getState().rowPreview);

      tableState = {
        ...tableState,
        columnFilters: [{ id: "name", value: "Sample" }],
      };
      rerender(<DictionaryTable enableRowPreview />);
      expect(openIds(getState().rowPreview)).toHaveLength(0);
      // As after a panel's close button: the row stays readable until the panel resets the preview.
      expect(getState().previewRowId).toBe(previewed);
    });

    it("keeps a previewed row when the table is hidden and shown again with the same filters", () => {
      matchMedia = mockMatchMedia(false);
      const { rerender } = render(
        <Activity mode="visible">
          <DictionaryTable enableRowPreview />
        </Activity>,
      );
      fireEvent.click(getRow("Sample 1"));
      expect(openIds(getState().rowPreview)).toHaveLength(1);

      // Hiding and showing the table runs its effects again, with its state and the filters unchanged.
      rerender(
        <Activity mode="hidden">
          <DictionaryTable enableRowPreview />
        </Activity>,
      );
      rerender(
        <Activity mode="visible">
          <DictionaryTable enableRowPreview />
        </Activity>,
      );
      expect(openIds(getState().rowPreview)).toHaveLength(1);
    });

    it("renders once for a filter change when no row is open", () => {
      matchMedia = mockMatchMedia(false);
      const onRender = jest.fn();
      const { rerender } = render(<DictionaryTable onRender={onRender} />);
      onRender.mockClear();

      tableState = { ...tableState, globalFilter: "Sample" };
      rerender(<DictionaryTable onRender={onRender} />);
      expect(onRender).toHaveBeenCalledTimes(1);
    });

    it("keeps open rows when the table rerenders with the same filters", () => {
      matchMedia = mockMatchMedia(false);
      const { rerender } = render(<DictionaryTable />);
      fireEvent.click(getRow("Sample 1"));

      rerender(<DictionaryTable />);
      expect(openIds(getState().rowDisclosure)).toHaveLength(1);
    });
  });

  it("builds the table without the expanding options", () => {
    matchMedia = mockMatchMedia(false);
    render(<DictionaryTable />);
    expect(getState().expandingOptions).toEqual([]);
  });
});
