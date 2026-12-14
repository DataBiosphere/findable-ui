import { COLUMN_IDENTIFIER } from "../src/components/Table/common/columnIdentifier";
import { sortingFn } from "../src/components/Table/common/utils";
import type { ColumnConfig } from "../src/config/entities";
import { buildColumnDefs } from "../src/views/ExploreView/entityList/table/state/adapter/utils";

interface Row {
  count: number;
  name: string;
}

const COLUMNS_CONFIG = [
  { componentConfig: {}, header: "Name", id: "name", width: "auto" },
  {
    componentConfig: {},
    filterFn: "inNumberRange",
    header: "Count",
    id: "count",
    width: "auto",
  },
] as unknown as ColumnConfig<Row>[];

describe("buildColumnDefs", () => {
  it("puts the row position and row selection columns before the configured columns", () => {
    const columnDefs = buildColumnDefs(COLUMNS_CONFIG);

    expect(columnDefs.map(({ id }) => id)).toEqual([
      COLUMN_IDENTIFIER.ROW_POSITION,
      COLUMN_IDENTIFIER.ROW_SELECTION,
      "name",
      "count",
    ]);
  });

  it("defaults a column's filter function to arrIncludesSome, and keeps a configured one", () => {
    const [, , name, count] = buildColumnDefs(COLUMNS_CONFIG);

    expect(name.filterFn).toBe("arrIncludesSome");
    expect(count.filterFn).toBe("inNumberRange");
  });

  it("gives each configured column a cell and findable-ui's sorting function", () => {
    const [, , name, count] = buildColumnDefs(COLUMNS_CONFIG);

    expect(name.cell).toBeInstanceOf(Function);
    expect(name.sortingFn).toBe(sortingFn);
    expect(count.sortingFn).toBe(sortingFn);
  });
});
