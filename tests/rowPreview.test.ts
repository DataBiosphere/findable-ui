import {
  ColumnDef,
  getCoreRowModel,
  getFilteredRowModel,
  Table,
  useReactTable,
} from "@tanstack/react-table";
import { act, renderHook } from "@testing-library/react";
import { ROW_PREVIEW } from "../src/components/Table/features/RowPreview/constants";
import { getRowPreviewRow } from "../src/components/Table/features/RowPreview/utils";

interface Item {
  name: string;
}

interface TableProps {
  data: Item[];
  globalFilter?: string;
}

const COLUMNS: ColumnDef<Item>[] = [{ accessorKey: "name" }];

const DATA: Item[] = [{ name: "Alpha" }, { name: "Beta" }];

// The next page of the table: new records, with their own ids.
const NEXT_PAGE: Item[] = [{ name: "Gamma" }];

/**
 * Returns a row's id: its record's name.
 * @param item - Row data.
 * @returns Row id.
 */
function getRowId(item: Item): string {
  return item.name;
}

/**
 * Renders a filterable table with the row preview feature, with rows keyed by name.
 * @param initialProps - The table's data and global filter.
 * @returns The rendered hook's result, holding the table, and its rerender function.
 */
function renderTable(initialProps: TableProps): {
  rerender: (props: TableProps) => void;
  result: { current: Table<Item> };
} {
  return renderHook(
    ({ data, globalFilter }: TableProps) =>
      useReactTable<Item>({
        _features: [ROW_PREVIEW],
        columns: COLUMNS,
        data,
        getCoreRowModel: getCoreRowModel(),
        getFilteredRowModel: getFilteredRowModel(),
        getRowId,
        state: { globalFilter },
      }),
    { initialProps },
  );
}

/**
 * Returns the name of the row the table returns for its preview.
 * @param table - Table.
 * @returns The previewed row's name, or undefined.
 */
function getPreviewName(table: Table<Item>): string | undefined {
  return table.getRowPreviewRow()?.original.name;
}

/**
 * Renders the table, previews "Alpha" and reads it while it is in the table, as a panel does.
 * @returns The rendered table and its rerender function.
 */
function renderPreviewedTable(): ReturnType<typeof renderTable> {
  const rendered = renderTable({ data: DATA });
  act(() => rendered.result.current.setRowPreview({ Alpha: true }));
  expect(getPreviewName(rendered.result.current)).toBe("Alpha");
  return rendered;
}

describe("ROW_PREVIEW getRowPreviewRow", () => {
  it.each([
    ["a filter removes it", { data: DATA, globalFilter: "Beta" }],
    ["new data replaces it", { data: NEXT_PAGE }],
  ])(
    "keeps a closing preview's row after %s, until the preview resets",
    (_, props: TableProps) => {
      const { rerender, result } = renderPreviewedTable();

      rerender(props);
      act(() => result.current.toggleRowPreview());
      expect(result.current.getIsRowPreview()).toBe(false);
      expect(getPreviewName(result.current)).toBe("Alpha");

      act(() => result.current.resetRowPreview());
      expect(result.current.getRowPreviewRow()).toBeUndefined();
    },
  );

  it("keeps an open preview's row after a filter removes it, so a later close still has it", () => {
    const { rerender, result } = renderPreviewedTable();

    rerender({ data: DATA, globalFilter: "Beta" });
    expect(getPreviewName(result.current)).toBe("Alpha");

    act(() => result.current.toggleRowPreview());
    expect(getPreviewName(result.current)).toBe("Alpha");
  });

  it("doesn't return the kept row for another previewed row", () => {
    const { rerender, result } = renderPreviewedTable();

    rerender({ data: DATA, globalFilter: "Alpha" });
    act(() => result.current.setRowPreview({ Beta: false }));
    expect(result.current.getRowPreviewRow()).toBeUndefined();
  });

  it("drops the kept row when the preview resets", () => {
    const { rerender, result } = renderPreviewedTable();

    act(() => result.current.resetRowPreview());
    rerender({ data: DATA, globalFilter: "Beta" });
    act(() => result.current.setRowPreview({ Alpha: false }));
    expect(result.current.getRowPreviewRow()).toBeUndefined();
  });

  it("drops the kept row when it reads the preview after the state is cleared", () => {
    const { rerender, result } = renderPreviewedTable();

    act(() => result.current.setRowPreview(undefined));
    expect(result.current.getRowPreviewRow()).toBeUndefined();

    rerender({ data: DATA, globalFilter: "Beta" });
    act(() => result.current.setRowPreview({ Alpha: false }));
    expect(result.current.getRowPreviewRow()).toBeUndefined();
  });

  it("returns the row model's row when called without a kept row", () => {
    const { rerender, result } = renderPreviewedTable();

    expect(getRowPreviewRow(result.current)?.original.name).toBe("Alpha");

    rerender({ data: DATA, globalFilter: "Beta" });
    expect(getRowPreviewRow(result.current)).toBeUndefined();
  });
});

describe("ROW_PREVIEW setRowPreview", () => {
  it("throws when the table has no getRowId", () => {
    const { result } = renderHook(() =>
      useReactTable<Item>({
        _features: [ROW_PREVIEW],
        columns: COLUMNS,
        data: DATA,
        getCoreRowModel: getCoreRowModel(),
      }),
    );

    expect(() => result.current.setRowPreview({ 0: true })).toThrow(
      "ROW_PREVIEW requires the table option getRowId",
    );
  });
});
