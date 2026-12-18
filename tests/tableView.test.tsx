import { jest } from "@jest/globals";
import type { RowData, Table } from "@tanstack/react-table";
import { render, screen } from "@testing-library/react";
import type { JSX } from "react";

const LIST_VIEW = { enableRowPreview: false };
const SCROLL_BOX = "scroll-box";
const TABLE = {} as Table<RowData>;

// Route of the current entity.
let route = "datasets";
const tableCreator = jest.fn<(props: unknown) => void>();

jest.unstable_mockModule("../src/hooks/useConfig", () => ({
  useConfig: jest.fn(() => ({ entityConfig: { listView: LIST_VIEW, route } })),
}));
jest.unstable_mockModule("../src/components/TableCreator/tableCreator", () => ({
  // Renders a scroll box in place of the table, so a test can tell whether the table was mounted again.
  TableCreator: (props: unknown): JSX.Element => {
    tableCreator(props);
    return <div data-testid={SCROLL_BOX} />;
  },
}));

const { TableView } =
  await import("../src/components/Index/components/EntityView/components/views/TableView/tableView");

describe("TableView", () => {
  beforeEach(() => {
    route = "datasets";
    tableCreator.mockClear();
  });

  it("renders the table with the entity's list view, scrolling the page", () => {
    render(<TableView loading={false} table={TABLE} />);

    expect(tableCreator).toHaveBeenLastCalledWith({
      listView: LIST_VIEW,
      loading: false,
      pageScroll: true,
      table: TABLE,
    });
  });

  it("renders the table while it is loading, so the table shows its loading panel", () => {
    render(<TableView loading table={TABLE} />);

    expect(tableCreator).toHaveBeenLastCalledWith(
      expect.objectContaining({ loading: true, table: TABLE }),
    );
  });

  it("mounts a new table for the next entity, so its scroll box starts at the left", () => {
    const { rerender } = render(<TableView loading={false} table={TABLE} />);
    const scrollBox = screen.getByTestId(SCROLL_BOX);
    scrollBox.scrollLeft = 322;

    route = "files";
    rerender(<TableView loading={false} table={TABLE} />);

    const nextScrollBox = screen.getByTestId(SCROLL_BOX);
    expect(nextScrollBox).not.toBe(scrollBox);
    expect(nextScrollBox.scrollLeft).toBe(0);
  });

  it("keeps the table mounted while the entity stays the same", () => {
    const { rerender } = render(<TableView loading table={TABLE} />);
    const scrollBox = screen.getByTestId(SCROLL_BOX);

    rerender(<TableView loading={false} table={TABLE} />);

    expect(screen.getByTestId(SCROLL_BOX)).toBe(scrollBox);
  });
});
