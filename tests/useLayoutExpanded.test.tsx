import { jest } from "@jest/globals";
import { getCoreRowModel, Table, useReactTable } from "@tanstack/react-table";
import { act, renderHook } from "@testing-library/react";
import { ROW_DIRECTION } from "../src/components/Table/common/entities";
import { useLayoutExpanded } from "../src/components/Table/hooks/UseLayoutExpanded/hook";

type Row = { id: string };

const COLUMNS = [{ accessorKey: "id" }];
const DATA: Row[] = [{ id: "1" }, { id: "2" }];

/**
 * Renders a table whose initial expanded rows are every row, with one row opened, and returns it with a function that
 * renders the layout hook on it.
 * @param onExpandedReset - Expanded reset option, if any.
 * @returns The rendered table, and a function that renders the hook with a row direction.
 */
function renderTable(onExpandedReset?: (defaultState?: boolean) => void): {
  renderLayout: (
    rowDirection: ROW_DIRECTION,
  ) => (props: { rowDirection: ROW_DIRECTION }) => void;
  table: { current: Table<Row> };
} {
  const { result } = renderHook(() =>
    useReactTable<Row>({
      columns: COLUMNS,
      data: DATA,
      getCoreRowModel: getCoreRowModel(),
      initialState: { expanded: true },
      onExpandedReset,
    }),
  );
  act(() => result.current.setExpanded({ "1": true }));
  return {
    renderLayout: (rowDirection) =>
      renderHook(
        ({ rowDirection: direction }: { rowDirection: ROW_DIRECTION }) =>
          useLayoutExpanded(result.current, direction),
        { initialProps: { rowDirection } },
      ).rerender,
    table: result,
  };
}

describe("useLayoutExpanded", () => {
  it("collapses every row in the vertical layout", () => {
    const { renderLayout, table } = renderTable();

    renderLayout(ROW_DIRECTION.VERTICAL);

    expect(table.current.getState().expanded).toEqual({});
  });

  it("resets the rows to the table's initial expanded rows on a change to the default layout", () => {
    const { renderLayout, table } = renderTable();
    const rerender = renderLayout(ROW_DIRECTION.VERTICAL);

    rerender({ rowDirection: ROW_DIRECTION.DEFAULT });

    expect(table.current.getState().expanded).toBe(true);
  });

  it("keeps the rows a user opened while the layout stays the same", () => {
    const { renderLayout, table } = renderTable();
    const rerender = renderLayout(ROW_DIRECTION.VERTICAL);
    act(() => table.current.setExpanded({ "2": true }));

    rerender({ rowDirection: ROW_DIRECTION.VERTICAL });

    expect(table.current.getState().expanded).toEqual({ "2": true });
  });

  it("resets through the table's expanded reset option", () => {
    const onExpandedReset = jest.fn();
    const { renderLayout, table } = renderTable(onExpandedReset);
    const rerender = renderLayout(ROW_DIRECTION.VERTICAL);

    rerender({ rowDirection: ROW_DIRECTION.DEFAULT });

    expect(onExpandedReset.mock.calls).toEqual([[true], [undefined]]);
    expect(table.current.getState().expanded).toEqual({ "1": true });
  });
});
