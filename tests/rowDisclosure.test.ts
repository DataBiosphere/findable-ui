import { jest } from "@jest/globals";
import {
  ColumnDef,
  functionalUpdate,
  getCoreRowModel,
  getGroupedRowModel,
  OnChangeFn,
  Row,
  Table,
  TableOptions,
  useReactTable,
} from "@tanstack/react-table";
import { act, renderHook } from "@testing-library/react";
import { ROW_DISCLOSURE } from "../src/components/Table/features/RowDisclosure/constants";
import type { RowDisclosureState } from "../src/components/Table/features/RowDisclosure/types";

interface RowData {
  group: string;
  name: string;
}

const DATA: RowData[] = [
  { group: "x", name: "a" },
  { group: "x", name: "b" },
  { group: "y", name: "c" },
];

const COLUMNS: ColumnDef<RowData>[] = [
  { accessorKey: "name" },
  { accessorKey: "group" },
];

/**
 * Renders a table with the row disclosure feature.
 * @param options - Table options to add.
 * @returns The rendered hook's result, holding the table.
 */
function renderTable(options: Partial<TableOptions<RowData>> = {}): {
  current: Table<RowData>;
} {
  const { result } = renderHook(() =>
    useReactTable<RowData>({
      _features: [ROW_DISCLOSURE],
      columns: COLUMNS,
      data: DATA,
      getCoreRowModel: getCoreRowModel(),
      ...options,
    }),
  );
  return result;
}

/**
 * Renders a table grouped by the group column and returns its first group row.
 * @param columnVisibility - Column visibility.
 * @returns The first group row.
 */
function renderGroupRow(
  columnVisibility: Record<string, boolean>,
): Row<RowData> {
  const table = renderTable({
    autoResetPageIndex: false, // Grouping otherwise queues a page reset outside act().
    getGroupedRowModel: getGroupedRowModel(),
    initialState: { columnVisibility, grouping: ["group"] },
  });
  const [groupRow] = table.current.getRowModel().rows;
  return groupRow;
}

describe("ROW_DISCLOSURE", () => {
  it("starts with no row disclosed", () => {
    const table = renderTable();
    expect(table.current.getState().rowDisclosure).toEqual({});
    expect(table.current.getRow("1").getIsDisclosed()).toBe(false);
  });

  it("starts with the rows the table's initial state discloses", () => {
    const table = renderTable({ initialState: { rowDisclosure: { 1: true } } });
    expect(table.current.getRow("0").getIsDisclosed()).toBe(false);
    expect(table.current.getRow("1").getIsDisclosed()).toBe(true);
  });

  it("discloses and hides one row, leaving the others and expanded unchanged", () => {
    const table = renderTable();
    act(() => table.current.getRow("2").toggleDisclosed());
    expect(table.current.getRow("2").getIsDisclosed()).toBe(true);
    expect(table.current.getRow("0").getIsDisclosed()).toBe(false);
    expect(table.current.getState().expanded).toEqual({});

    act(() => table.current.getRow("2").toggleDisclosed());
    expect(table.current.getRow("2").getIsDisclosed()).toBe(false);
  });

  it("sets a row to the given value", () => {
    const table = renderTable();
    act(() => table.current.getRow("1").toggleDisclosed(true));
    act(() => table.current.getRow("1").toggleDisclosed(true));
    expect(table.current.getRow("1").getIsDisclosed()).toBe(true);
  });

  it("resets to the table's initial state", () => {
    const table = renderTable({ initialState: { rowDisclosure: { 0: true } } });
    act(() => table.current.getRow("0").toggleDisclosed());
    act(() => table.current.getRow("2").toggleDisclosed());
    act(() => table.current.resetRowDisclosure());
    expect(table.current.getState().rowDisclosure).toEqual({ 0: true });
  });

  it("resets to no disclosed rows with defaultState", () => {
    const table = renderTable({ initialState: { rowDisclosure: { 0: true } } });
    act(() => table.current.getRow("2").toggleDisclosed());
    act(() => table.current.resetRowDisclosure(true));
    expect(table.current.getState().rowDisclosure).toEqual({});
  });

  it("sends each change to onRowDisclosureChange", () => {
    const onRowDisclosureChange = jest.fn<OnChangeFn<RowDisclosureState>>();
    const rowDisclosure: RowDisclosureState = { 0: true };
    const table = renderTable({
      onRowDisclosureChange,
      state: { rowDisclosure },
    });
    act(() => table.current.getRow("1").toggleDisclosed());
    expect(onRowDisclosureChange).toHaveBeenCalledTimes(1);
    const [updater] = onRowDisclosureChange.mock.calls[0];
    expect(functionalUpdate(updater, rowDisclosure)).toEqual({
      0: true,
      1: true,
    });
  });

  it("shows no row as disclosed when the table turns row disclosure off, and keeps the state", () => {
    const table = renderTable({
      enableRowDisclosure: false,
      initialState: { rowDisclosure: { "0": true } },
    });
    expect(table.current.getRow("0").getIsDisclosed()).toBe(false);
    expect(table.current.getState().rowDisclosure).toEqual({ "0": true });
  });

  describe("enableMultiRowDisclosure", () => {
    it("closes the other rows when a row opens, with multiple disclosure off", () => {
      const table = renderTable({
        enableMultiRowDisclosure: false,
        initialState: { rowDisclosure: { "0": true, "1": true } },
      });
      act(() => table.current.getRow("2").toggleDisclosed());
      expect(table.current.getState().rowDisclosure).toEqual({ "2": true });
    });

    it("closes only the row when a row closes, with multiple disclosure off", () => {
      const table = renderTable({
        enableMultiRowDisclosure: false,
        initialState: { rowDisclosure: { "0": true, "1": true } },
      });
      act(() => table.current.getRow("1").toggleDisclosed(false));
      expect(table.current.getState().rowDisclosure).toEqual({
        "0": true,
        "1": false,
      });
    });

    it("leaves the other rows open when a row opens, by default", () => {
      const table = renderTable({
        initialState: { rowDisclosure: { "0": true } },
      });
      act(() => table.current.getRow("2").toggleDisclosed());
      expect(table.current.getState().rowDisclosure).toEqual({
        "0": true,
        "2": true,
      });
    });
  });

  describe("getCanDisclose", () => {
    it("lets a row with another visible column disclose", () => {
      const table = renderTable();
      expect(table.current.getRow("0").getCanDisclose()).toBe(true);
    });

    // The pinned cell shows in the card's summary, so a row showing one column has nothing else to disclose.
    it("stops a row with one visible column disclosing", () => {
      const table = renderTable({
        initialState: { columnVisibility: { group: false } },
      });
      expect(table.current.getRow("0").getCanDisclose()).toBe(false);
    });

    // A grouped row's details are its sub-rows' cells outside the grouped column.
    it("lets a grouped row disclose when a column other than the grouped one is visible", () => {
      const groupRow = renderGroupRow({ group: false });
      expect(groupRow.getIsGrouped()).toBe(true);
      expect(groupRow.getCanDisclose()).toBe(true);
    });

    it("stops a grouped row disclosing when only the grouped column is visible", () => {
      const groupRow = renderGroupRow({ name: false });
      expect(groupRow.getIsGrouped()).toBe(true);
      expect(groupRow.getCanDisclose()).toBe(false);
    });

    it("stops every row disclosing when the table turns row disclosure off", () => {
      const table = renderTable({ enableRowDisclosure: false });
      expect(table.current.getRow("0").getCanDisclose()).toBe(false);
    });

    it("lets the table's getRowCanDisclose decide", () => {
      const table = renderTable({
        getRowCanDisclose: (row) => row.original.name === "b",
      });
      expect(table.current.getRow("0").getCanDisclose()).toBe(false);
      expect(table.current.getRow("1").getCanDisclose()).toBe(true);
    });
  });
});
