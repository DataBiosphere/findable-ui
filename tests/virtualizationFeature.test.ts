import {
  createTable,
  getCoreRowModel,
  type TableOptions,
} from "@tanstack/react-table";
import { VIRTUALIZATION } from "../src/components/Table/features/Virtualization/constants";

interface Row {
  name: string;
}

/**
 * Builds a table with the virtualization feature and the given options.
 * @param options - Table options.
 * @returns The table.
 */
function buildTable(
  options: Partial<TableOptions<Row>> = {},
): ReturnType<typeof createTable<Row>> {
  return createTable<Row>({
    _features: [VIRTUALIZATION],
    columns: [],
    data: [],
    getCoreRowModel: getCoreRowModel(),
    onStateChange: (): void => undefined,
    renderFallbackValue: null,
    state: {},
    ...options,
  });
}

describe("VIRTUALIZATION", () => {
  it("doesn't virtualize a table's rows by default", () => {
    expect(buildTable().getCanVirtualize()).toBe(false);
  });

  it("virtualizes a table's rows when the table enables virtualization", () => {
    expect(buildTable({ enableVirtualization: true }).getCanVirtualize()).toBe(
      true,
    );
  });
});
