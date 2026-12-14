import { jest } from "@jest/globals";
import { ThemeProvider } from "@mui/material";
import type { RowData, Table } from "@tanstack/react-table";
import { render, screen } from "@testing-library/react";
import { JSX } from "react";
import type { CategoryFilter } from "../src/components/Filter/components/Filters/filters";
import { VIEW_MODE } from "../src/components/Index/components/EntityView/components/controls/ViewToggle/hooks/UseViewToggle/types";
import { EntityViewContext } from "../src/components/Index/components/EntityView/context/context";
import { createAppTheme } from "../src/theme/theme";

const CATEGORY_FILTERS: CategoryFilter[] = [{ categoryViews: [] }];
const ENTITY_LIST_TYPE = "datasets";
const ENTITY_NAME = "Datasets";
const TABLE = {} as Table<RowData>;
const THEME = createAppTheme();

const chartView = jest.fn<(props: unknown) => void>();
const tableView = jest.fn<(props: unknown) => void>();

/**
 * Returns a module whose one export renders nothing.
 * @param name - Name of the export.
 * @returns The mocked module.
 */
function nullModule(name: string): Record<string, () => null> {
  return { [name]: (): null => null };
}

const CONTROLS = "../src/components/Index/components/EntityView/components";

jest.unstable_mockModule(`${CONTROLS}/controls/ActionButton/actionButton`, () =>
  nullModule("ActionButton"),
);
jest.unstable_mockModule(`${CONTROLS}/controls/ExportButton/exportButton`, () =>
  nullModule("ExportButton"),
);
jest.unstable_mockModule(`${CONTROLS}/controls/FilterButton/filterButton`, () =>
  nullModule("FilterButton"),
);
jest.unstable_mockModule(`${CONTROLS}/layout/Summary/summary`, () =>
  nullModule("Summary"),
);
jest.unstable_mockModule(`${CONTROLS}/layout/Title/title`, () =>
  nullModule("Title"),
);
jest.unstable_mockModule(`${CONTROLS}/navigation/Tabs/tabs`, () =>
  nullModule("Tabs"),
);
jest.unstable_mockModule(
  `${CONTROLS}/slots/EntityListSlot/entityListSlot`,
  () => nullModule("EntityListSlot"),
);
jest.unstable_mockModule(
  `${CONTROLS}/slots/EntityViewSlot/entityViewSlot`,
  () => nullModule("EntityViewSlot"),
);
jest.unstable_mockModule(`${CONTROLS}/views/ChartView/lazyChartView`, () => ({
  LazyChartView: (props: unknown): JSX.Element => {
    chartView(props);
    return <div>{VIEW_MODE.CHART}</div>;
  },
}));
jest.unstable_mockModule(`${CONTROLS}/views/TableView/tableView`, () => ({
  TableView: (props: unknown): JSX.Element => {
    tableView(props);
    return <div>{VIEW_MODE.TABLE}</div>;
  },
}));

const { Index } = await import("../src/components/Index/indexView");

/**
 * Renders Index in the given view mode.
 * @param viewMode - View mode the entity view context provides.
 */
function renderIndex(viewMode: VIEW_MODE): void {
  render(
    <ThemeProvider theme={THEME}>
      <EntityViewContext.Provider
        value={{
          onChange: jest.fn(),
          viewMode,
          viewStatus: { disabled: false },
        }}
      >
        <Index
          categoryFilters={CATEGORY_FILTERS}
          entityListType={ENTITY_LIST_TYPE}
          entityName={ENTITY_NAME}
          loading={false}
          table={TABLE}
        />
      </EntityViewContext.Provider>
    </ThemeProvider>,
  );
}

describe("Index", () => {
  beforeEach(() => {
    chartView.mockClear();
    tableView.mockClear();
  });

  it("passes the table to the table view in the table view mode", () => {
    renderIndex(VIEW_MODE.TABLE);

    expect(screen.getByText(VIEW_MODE.TABLE)).toBeTruthy();
    expect(tableView).toHaveBeenLastCalledWith({
      entityListType: ENTITY_LIST_TYPE,
      loading: false,
      table: TABLE,
    });
    expect(chartView).not.toHaveBeenCalled();
  });

  it("renders the chart view in the graph view mode", () => {
    renderIndex(VIEW_MODE.CHART);

    expect(screen.getByText(VIEW_MODE.CHART)).toBeTruthy();
    expect(chartView).toHaveBeenLastCalledWith({
      categoryFilters: CATEGORY_FILTERS,
      entityName: ENTITY_NAME,
      loading: false,
    });
    expect(tableView).not.toHaveBeenCalled();
  });
});
