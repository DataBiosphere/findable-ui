import {
  ColumnDef,
  getCoreRowModel,
  getFilteredRowModel,
  Row,
  Table,
  useReactTable,
} from "@tanstack/react-table";
import { act, renderHook } from "@testing-library/react";
import { ROW_PREVIEW } from "../src/components/Table/features/RowPreview/constants";
import { getRowPreviewRow } from "../src/components/Table/features/RowPreview/utils";
import { useRowPreviewRow } from "../src/components/Table/hooks/UseRowPreviewRow/hook";

interface Item {
  name: string;
}

interface Previewed {
  row: Row<Item> | undefined;
  table: Table<Item>;
}

interface TableProps {
  data: Item[];
  globalFilter?: string;
}

const COLUMNS: ColumnDef<Item>[] = [{ accessorKey: "name" }];

const DATA: Item[] = [{ name: "Alpha" }, { name: "Beta" }];

// The second page of a table without `getRowId`: row "0" is now a different record.
const NEXT_PAGE: Item[] = [{ name: "Gamma" }];

/**
 * Renders a filterable table with the row preview feature, and the hook on it, as a panel calls it. Row ids are row
 * indexes, as when an app sets no `getRowId`.
 * @param initialProps - The table's data and global filter.
 * @returns The rendered hook's result, holding the table and the hook's row, and its rerender function.
 */
function renderTable(initialProps: TableProps): {
  rerender: (props: TableProps) => void;
  result: { current: Previewed };
} {
  return renderHook(
    ({ data, globalFilter }: TableProps) => {
      const table = useReactTable<Item>({
        _features: [ROW_PREVIEW],
        columns: COLUMNS,
        data,
        getCoreRowModel: getCoreRowModel(),
        getFilteredRowModel: getFilteredRowModel(),
        state: { globalFilter },
      });
      return { row: useRowPreviewRow(table), table };
    },
    { initialProps },
  );
}

/**
 * Renders the table and previews its first row ("Alpha") while it is in the table.
 * @returns The rendered table and its rerender function.
 */
function renderPreviewedTable(): ReturnType<typeof renderTable> {
  const rendered = renderTable({ data: DATA });
  act(() => rendered.result.current.table.setRowPreview({ 0: true }));
  expect(rendered.result.current.row?.original.name).toBe("Alpha");
  return rendered;
}

describe("useRowPreviewRow", () => {
  it.each([
    ["a filter removes it", { data: DATA, globalFilter: "Beta" }],
    ["new data replaces it", { data: [] }],
  ])(
    "keeps a closing preview's row after %s, until the preview resets",
    (_, props: TableProps) => {
      const { rerender, result } = renderPreviewedTable();

      rerender(props);
      act(() => result.current.table.toggleRowPreview());
      expect(result.current.table.getIsRowPreview()).toBe(false);
      expect(result.current.row?.original.name).toBe("Alpha");

      act(() => result.current.table.resetRowPreview());
      expect(result.current.row).toBeUndefined();
    },
  );

  it("keeps an open preview's row after a filter removes it, so a later close still has it", () => {
    const { rerender, result } = renderPreviewedTable();

    rerender({ data: DATA, globalFilter: "Beta" });
    expect(result.current.row?.original.name).toBe("Alpha");

    act(() => result.current.table.toggleRowPreview());
    expect(result.current.row?.original.name).toBe("Alpha");
  });

  it("keeps a closing preview's row when new data gives its id to another record", () => {
    const { rerender, result } = renderPreviewedTable();

    act(() => result.current.table.toggleRowPreview());
    rerender({ data: NEXT_PAGE });
    expect(result.current.row?.original.name).toBe("Alpha");
  });

  it("returns an open preview's row from the table's new data", () => {
    const { rerender, result } = renderPreviewedTable();

    rerender({ data: NEXT_PAGE });
    expect(result.current.row?.original.name).toBe("Gamma");
  });

  it("doesn't return the kept row for another previewed row", () => {
    const { rerender, result } = renderPreviewedTable();

    rerender({ data: DATA, globalFilter: "Alpha" });
    act(() => result.current.table.setRowPreview({ 1: false }));
    expect(result.current.row).toBeUndefined();
  });

  it("drops the kept row when the preview resets", () => {
    const { rerender, result } = renderPreviewedTable();

    act(() => result.current.table.resetRowPreview());
    rerender({ data: DATA, globalFilter: "Beta" });
    act(() => result.current.table.setRowPreview({ 0: false }));
    expect(result.current.row).toBeUndefined();
  });

  it("keeps the row only for the component that calls it", () => {
    const { rerender, result } = renderPreviewedTable();

    rerender({ data: DATA, globalFilter: "Beta" });
    act(() => result.current.table.toggleRowPreview());
    const { result: other } = renderHook(() =>
      useRowPreviewRow(result.current.table),
    );
    expect(other.current).toBeUndefined();
  });

  it("returns the previewed row when the table's data array is rebuilt on each render from the same records", () => {
    const { result } = renderHook(() => {
      const table = useReactTable<Item>({
        _features: [ROW_PREVIEW],
        columns: COLUMNS,
        data: [...DATA],
        getCoreRowModel: getCoreRowModel(),
        state: { rowPreview: { 0: true } },
      });
      return useRowPreviewRow(table);
    });
    expect(result.current?.original.name).toBe("Alpha");
  });
});

describe("getRowPreviewRow", () => {
  it("returns the row model's row when called without a kept row", () => {
    const { rerender, result } = renderPreviewedTable();

    expect(getRowPreviewRow(result.current.table)?.original.name).toBe("Alpha");

    rerender({ data: DATA, globalFilter: "Beta" });
    expect(getRowPreviewRow(result.current.table)).toBeUndefined();
  });
});
