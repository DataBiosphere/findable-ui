import { matchers } from "@emotion/jest";
import { jest } from "@jest/globals";
import { ThemeProvider } from "@mui/material";
import type { Table } from "@tanstack/react-table";
import "@testing-library/jest-dom";
import { fireEvent, render, screen, within } from "@testing-library/react";
import { JSX, MouseEvent, ReactNode, useEffect } from "react";
import { VIEW_MODE } from "../src/components/Index/components/EntityView/components/controls/ViewToggle/hooks/UseViewToggle/types";
import { useEntityView } from "../src/components/Index/components/EntityView/context/hook";
import type { ExploreState } from "../src/providers/exploreState";
import { createAppTheme } from "../src/theme/theme";

expect.extend(matchers);

const CATALOG = "dcp2";
const ENTITY_LIST_TYPE = "datasets";
const OTHER_ENTITY_LIST_TYPE = "files";

const DATASETS_QUERY = { entityListType: ENTITY_LIST_TYPE };

const AI_ROUTES = { research: "/research/datasets", search: "/datasets" };

const dataSelector = jest.fn<(props: unknown) => void>();
const filters = jest.fn<(props: unknown) => void>();
const indexMount = jest.fn();
const indexView = jest.fn<(props: { loading: boolean }) => void>();
const searchAllFilters = jest.fn<(props: unknown) => void>();
const tableSelectorMount = jest.fn();
const exploreDispatch = jest.fn();
const useRestoreCatalogParam = jest.fn();
const useSetExploreList = jest.fn();
const useStateSyncManager =
  jest.fn<(props: { state: { query: unknown } }) => void>();

const exploreState = {
  categoryGroups: undefined,
  categoryViews: [],
  entities: {
    [ENTITY_LIST_TYPE]: { query: DATASETS_QUERY },
    [OTHER_ENTITY_LIST_TYPE]: {
      query: { entityListType: OTHER_ENTITY_LIST_TYPE },
    },
  },
  loading: false,
  tabValue: ENTITY_LIST_TYPE,
} as unknown as ExploreState;

jest.unstable_mockModule("../src/hooks/useBreakpoint", () => ({
  useBreakpoint: jest.fn(() => ({ mdDown: false })),
}));
jest.unstable_mockModule("../src/hooks/useConfig", () => ({
  useConfig: jest.fn(() => ({
    config: { ai: { enabled: true, routes: AI_ROUTES, url: "" } },
    entityConfig: { label: "Datasets" },
  })),
}));
jest.unstable_mockModule("../src/hooks/useExploreState", () => ({
  useExploreState: jest.fn(() => ({
    exploreDispatch,
    exploreState,
  })),
}));
jest.unstable_mockModule("../src/hooks/stateSyncManager/hook", () => ({
  useStateSyncManager,
}));
jest.unstable_mockModule("../src/providers/catalog/hook", () => ({
  useCatalogParam: jest.fn(() => CATALOG),
}));
jest.unstable_mockModule(
  "../src/providers/exploreList/hooks/UseSetExploreList/hook",
  () => ({ useSetExploreList }),
);
jest.unstable_mockModule(
  "../src/views/ExploreView/hooks/UseRestoreCatalogParam/hook",
  () => ({ useRestoreCatalogParam }),
);
jest.unstable_mockModule(
  "../src/views/ExploreView/hooks/UseValidateFilterParam/hook",
  () => ({ useValidateFilterParam: jest.fn() }),
);
jest.unstable_mockModule(
  "../src/views/ExploreView/hooks/UseUpdateFilterSort/hook",
  () => ({
    useUpdateFilterSort: jest.fn(() => ({
      enabled: false,
      filterSort: undefined,
      onFilterSortChange: jest.fn(),
    })),
  }),
);
jest.unstable_mockModule("../src/common/analytics/analytics", () => ({
  track: jest.fn(),
}));
jest.unstable_mockModule(
  "../src/components/Layout/components/Sidebar/sidebar",
  () => ({
    Sidebar: ({
      children,
      label,
    }: {
      children: ReactNode;
      label: string;
    }): JSX.Element => <aside aria-label={label}>{children}</aside>,
  }),
);
jest.unstable_mockModule(
  "../src/components/Layout/components/Sidebar/components/SidebarLabel/sidebarLabel",
  () => ({ SidebarLabel: (): null => null }),
);
jest.unstable_mockModule(
  "../src/components/Filter/components/ClearAllFilters/clearAllFilters",
  () => ({ ClearAllFilters: (): null => null }),
);
jest.unstable_mockModule(
  "../src/components/Filter/components/controls/Controls/components/FilterSort/filterSort",
  () => ({ FilterSort: (): null => null }),
);
jest.unstable_mockModule(
  "../src/components/Filter/components/SearchAllFilters/searchAllFilters",
  () => ({
    SearchAllFilters: (props: unknown): null => {
      searchAllFilters(props);
      return null;
    },
  }),
);
jest.unstable_mockModule(
  "../src/components/Filter/components/Filters/filters",
  () => ({
    Filters: (props: unknown): null => {
      filters(props);
      return null;
    },
  }),
);
jest.unstable_mockModule("../src/components/Index/indexView", () => ({
  Index: function Index(props: { loading: boolean }): JSX.Element {
    indexView(props);
    useEffect(() => {
      indexMount();
    }, []);
    const { onChange, viewMode } = useEntityView();
    return (
      <button
        onClick={(event: MouseEvent<HTMLElement>): void =>
          onChange?.(event, VIEW_MODE.CHART)
        }
      >
        {viewMode}
      </button>
    );
  },
}));
jest.unstable_mockModule(
  "../src/views/ExploreView/entityList/table/selector/tableSelector",
  () => ({
    TableSelector: ({
      children,
    }: {
      children: (props: { table: Table<unknown> }) => ReactNode;
    }): ReactNode => {
      useEffect(() => {
        tableSelectorMount();
      }, []);
      return children({ table: { options: {} } as Table<unknown> });
    },
  }),
);
jest.unstable_mockModule(
  "../src/views/ExploreView/entityList/data/selector/dataSelector",
  () => ({
    DataSelector: (props: unknown): null => {
      dataSelector(props);
      return null;
    },
  }),
);

const { ExploreView } = await import("../src/views/ExploreView/exploreView");
const { ARIA_LABEL } = await import("../src/views/ExploreView/constants");

describe("ExploreView", () => {
  beforeEach(() => {
    dataSelector.mockClear();
    exploreState.categoryViews = [];
    exploreState.tabValue = ENTITY_LIST_TYPE;
    filters.mockClear();
    indexMount.mockClear();
    indexView.mockClear();
    searchAllFilters.mockClear();
    tableSelectorMount.mockClear();
    useRestoreCatalogParam.mockClear();
    useSetExploreList.mockClear();
    useStateSyncManager.mockClear();
  });

  it("passes the page's statically loaded entities and entity list type to the data selector", () => {
    const data = [{ id: "dataset-1" }, { id: "dataset-2" }];

    render(<ExploreView data={data} entityListType={ENTITY_LIST_TYPE} />);

    expect(dataSelector).toHaveBeenLastCalledWith({
      data,
      entityListType: ENTITY_LIST_TYPE,
    });
  });

  it("passes no entities to the data selector when the page has none, e.g. a server-side fetched list", () => {
    render(<ExploreView entityListType={ENTITY_LIST_TYPE} />);

    expect(dataSelector).toHaveBeenLastCalledWith({
      data: undefined,
      entityListType: ENTITY_LIST_TYPE,
    });
  });

  it("syncs the URL with the query of the page's entity list type and the selected catalog", () => {
    render(<ExploreView entityListType={ENTITY_LIST_TYPE} />);

    expect(useStateSyncManager.mock.lastCall?.[0].state.query).toEqual({
      ...DATASETS_QUERY,
      catalog: CATALOG,
    });
  });

  it("restores the selected catalog to the URL", () => {
    render(<ExploreView entityListType={ENTITY_LIST_TYPE} />);

    expect(useRestoreCatalogParam).toHaveBeenLastCalledWith(
      CATALOG,
      exploreDispatch,
    );
  });

  it("sets the explore list to the page's entity list type", () => {
    render(<ExploreView entityListType={ENTITY_LIST_TYPE} />);

    expect(useSetExploreList).toHaveBeenLastCalledWith(ENTITY_LIST_TYPE);
  });

  it("keeps the table selector mounted while the explore state stays on the same tab", () => {
    const { rerender } = render(
      <ExploreView entityListType={ENTITY_LIST_TYPE} />,
    );

    rerender(<ExploreView entityListType={OTHER_ENTITY_LIST_TYPE} />);

    expect(tableSelectorMount).toHaveBeenCalledTimes(1);
  });

  it("keeps the table selector mounted when the explore state's tab changes", () => {
    const { rerender } = render(
      <ExploreView entityListType={ENTITY_LIST_TYPE} />,
    );

    exploreState.tabValue = OTHER_ENTITY_LIST_TYPE;
    rerender(<ExploreView entityListType={OTHER_ENTITY_LIST_TYPE} />);

    expect(tableSelectorMount).toHaveBeenCalledTimes(1);
  });

  it("keeps the index, with its tabs, mounted when the explore state's tab changes", () => {
    const { rerender } = render(
      <ExploreView entityListType={ENTITY_LIST_TYPE} />,
    );

    exploreState.tabValue = OTHER_ENTITY_LIST_TYPE;
    rerender(<ExploreView entityListType={OTHER_ENTITY_LIST_TYPE} />);

    expect(indexMount).toHaveBeenCalledTimes(1);
  });

  it("shows the entity list as not loading when the explore state is on the page's entity list", () => {
    render(<ExploreView entityListType={ENTITY_LIST_TYPE} />);

    expect(indexView.mock.lastCall?.[0].loading).toBe(false);
  });

  it("shows the entity list as loading until the explore state's tab is the page's entity list", () => {
    render(<ExploreView entityListType={OTHER_ENTITY_LIST_TYPE} />);

    expect(indexView.mock.lastCall?.[0].loading).toBe(true);
  });

  it("renders no filters sidebar when there are no categories to filter by", () => {
    render(<ExploreView entityListType={ENTITY_LIST_TYPE} />);

    expect(screen.queryByLabelText(ARIA_LABEL.SIDEBAR)).toBeNull();
    expect(filters).not.toHaveBeenCalled();
  });

  it("renders the filters sidebar with the explore state's categories", () => {
    const categoryViews = [
      { key: "access", label: "Access", values: [] },
    ] as unknown as ExploreState["categoryViews"];
    exploreState.categoryViews = categoryViews;

    render(
      <ThemeProvider theme={createAppTheme()}>
        <ExploreView entityListType={ENTITY_LIST_TYPE} />
      </ThemeProvider>,
    );

    expect(screen.getByLabelText(ARIA_LABEL.SIDEBAR)).toBeTruthy();
    expect(searchAllFilters.mock.lastCall?.[0]).toMatchObject({
      categoryViews,
    });
    expect(filters.mock.lastCall?.[0]).toMatchObject({
      categoryFilters: [{ categoryViews }],
    });
  });

  it("renders the Search/Research toggle in the filters sidebar, with AI routes configured", () => {
    exploreState.categoryViews = [
      { key: "access", label: "Access", values: [] },
    ] as unknown as ExploreState["categoryViews"];

    render(
      <ThemeProvider theme={createAppTheme()}>
        <ExploreView entityListType={ENTITY_LIST_TYPE} />
      </ThemeProvider>,
    );

    const { getByRole } = within(screen.getByLabelText(ARIA_LABEL.SIDEBAR));
    expect(getByRole("link", { name: "Search" })).toHaveAttribute(
      "href",
      AI_ROUTES.search,
    );
    expect(getByRole("link", { name: /Research/ })).toHaveAttribute(
      "href",
      AI_ROUTES.research,
    );
    // The toggle sits in its box, which hides itself when the toggle renders nothing.
    expect(
      getByRole("link", { name: "Search" }).closest(
        ".MuiToggleButtonGroup-root",
      )?.parentElement,
    ).toHaveStyleRule("display", "none", { target: ":empty" });
  });

  it("keeps the view mode when the explore state's tab changes", () => {
    const { rerender } = render(
      <ExploreView entityListType={ENTITY_LIST_TYPE} />,
    );
    fireEvent.click(screen.getByRole("button"));

    exploreState.tabValue = OTHER_ENTITY_LIST_TYPE;
    rerender(<ExploreView entityListType={OTHER_ENTITY_LIST_TYPE} />);

    expect(screen.getByRole("button").textContent).toBe(VIEW_MODE.CHART);
  });
});
