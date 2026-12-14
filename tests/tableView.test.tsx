import { jest } from "@jest/globals";
import type { RowData, Table } from "@tanstack/react-table";
import { render } from "@testing-library/react";

const LIST_VIEW = { enableRowPreview: false };
const TABLE = {} as Table<RowData>;

const tableCreator = jest.fn<(props: unknown) => void>();

jest.unstable_mockModule("../src/hooks/useConfig", () => ({
  useConfig: jest.fn(() => ({ entityConfig: { listView: LIST_VIEW } })),
}));
jest.unstable_mockModule("../src/components/TableCreator/tableCreator", () => ({
  TableCreator: (props: unknown): null => {
    tableCreator(props);
    return null;
  },
}));

const { TableView } =
  await import("../src/components/Index/components/EntityView/components/views/TableView/tableView");

describe("TableView", () => {
  beforeEach(() => {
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
});
