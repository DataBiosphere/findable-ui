import { jest } from "@jest/globals";
import type { RowData, Table } from "@tanstack/react-table";
import { act, fireEvent, render, screen } from "@testing-library/react";
import { type Dispatch, type JSX, useEffect } from "react";
import type { EntityConfig, SiteConfig } from "../src/config/entities";
import { EXPLORE_MODE } from "../src/hooks/useExploreMode/types";
import type {
  ExploreAction,
  ExploreState,
} from "../src/providers/exploreState";
import { getAllRowsVirtualizer } from "./utils/virtualizer";

interface Row {
  id: string;
  name: string;
}

const ALIGNMENTS = "alignments";
const ANNOTATIONS = "annotations";
const VIEW_MODE = { GRAPH: "GRAPH", TABLE: "TABLE" } as const;

type ViewMode = (typeof VIEW_MODE)[keyof typeof VIEW_MODE];

// Two groups, one row each.
const LIST_ITEMS: Row[] = [
  { id: "1", name: "a" },
  { id: "2", name: "b" },
];

// The first card's toggle.
const TOGGLE_NAME = "Row details: 1";

/**
 * Renders a cell's value.
 * @param props - Props.
 * @param props.value - Value.
 * @returns The value.
 */
function Cell({ value }: { value: string }): JSX.Element {
  return <span>{value}</span>;
}

/**
 * Creates a column that renders the row's value for the given key.
 * @param id - Column id, the row's key.
 * @param header - Column header.
 * @returns Column config.
 */
function createColumnConfig(id: keyof Row, header: string): object {
  return {
    componentConfig: {
      component: Cell,
      viewBuilder: (row: Row) => ({ value: row[id] }),
    },
    header,
    id,
    width: "auto",
  };
}

/**
 * Creates a grouped entity that starts with every group expanded, as every HPRC Data Explorer entity does.
 * @param route - Entity route.
 * @returns Entity config.
 */
function createEntityConfig(route: string): EntityConfig<Row> {
  return {
    exploreMode: EXPLORE_MODE.CS_FETCH_CS_FILTERING,
    getId: (row: Row): string => row.id,
    list: {
      columns: [
        createColumnConfig("id", "Id"),
        createColumnConfig("name", "Name"),
      ],
      tableOptions: { initialState: { expanded: true, grouping: ["name"] } },
    },
    listView: {},
    route,
  } as unknown as EntityConfig<Row>;
}

const CONFIG = {
  categoryGroupConfig: { categoryGroups: [], key: "default" },
  entities: [ALIGNMENTS, ANNOTATIONS].map(createEntityConfig),
} as unknown as SiteConfig;

// Route of the page's entity.
let route = ALIGNMENTS;
// The explore state, its dispatch and the table last rendered.
let exploreDispatch: Dispatch<ExploreAction>;
let exploreState: ExploreState;
let table: Table<Row>;

/**
 * Keeps the explore state, its dispatch and the table last rendered, for the test to read and drive.
 * @param dispatch - Explore state dispatch.
 * @param state - Explore state.
 * @param entityTable - Explore table.
 */
function keepRendered(
  dispatch: Dispatch<ExploreAction>,
  state: ExploreState,
  entityTable: Table<Row>,
): void {
  exploreDispatch = dispatch;
  exploreState = state;
  table = entityTable;
}

jest.unstable_mockModule("../src/common/analytics/analytics", () => ({
  track: jest.fn(),
}));
jest.unstable_mockModule("../src/hooks/useConfig", () => ({
  useConfig: jest.fn(() => ({
    config: CONFIG,
    defaultEntityListType: ALIGNMENTS,
    entityConfig: createEntityConfig(route),
  })),
}));
jest.unstable_mockModule("../src/hooks/useURLFilterParams/hook", () => ({
  useURLFilterParams: jest.fn(() => ({ decodedFilterParam: "[]" })),
}));

const { CollapsableRows } =
  await import("../src/components/Table/components/TableRows/components/CollapsableRows/collapsableRows");

// In place of the table, the cards alone, as at a narrow width, with every row in view.
jest.unstable_mockModule("../src/components/TableCreator/tableCreator", () => ({
  TableCreator: ({ table }: { table: Table<RowData> }): JSX.Element => {
    const { rows } = table.getRowModel();
    return (
      <table>
        <tbody>
          <CollapsableRows
            rows={rows}
            tableInstance={table}
            virtualizer={getAllRowsVirtualizer(rows)}
          />
        </tbody>
      </table>
    );
  },
}));

const { ExploreActionKind, ExploreStateProvider } =
  await import("../src/providers/exploreState");
const { useExploreState } = await import("../src/hooks/useExploreState");
const { useAdapter } =
  await import("../src/views/ExploreView/entityList/table/adapter/useAdapter");
const { TableView } =
  await import("../src/components/Index/components/EntityView/components/views/TableView/tableView");

/**
 * Props for the explore table harness.
 */
interface ExploreTableProps {
  entityListType: string;
  viewMode: ViewMode;
}

/**
 * Builds the explore table for the page's entity, as the explore view does, and renders its table view in the table
 * view mode, or nothing in the graph view mode.
 * @param props - Props.
 * @param props.entityListType - Page's entity list type.
 * @param props.viewMode - View mode.
 * @returns The table view, or nothing.
 */
function ExploreTable({
  entityListType,
  viewMode,
}: ExploreTableProps): JSX.Element | null {
  const { exploreDispatch: dispatch, exploreState: state } = useExploreState();
  const { table: entityTable } = useAdapter<Row>(entityListType);
  keepRendered(dispatch, state, entityTable);

  useEffect(() => {
    dispatch({
      payload: entityListType,
      type: ExploreActionKind.SelectEntityType,
    });
  }, [dispatch, entityListType]);

  if (viewMode === VIEW_MODE.GRAPH) return null;
  return <TableView loading={false} table={entityTable} />;
}

/**
 * Renders the explore table inside the explore state provider.
 * @param props - Props.
 * @param props.entityListType - Page's entity list type.
 * @param props.viewMode - View mode.
 * @returns The explore state provider with the explore table.
 */
function Explore({ entityListType, viewMode }: ExploreTableProps): JSX.Element {
  return (
    <ExploreStateProvider entityListType={entityListType}>
      <ExploreTable entityListType={entityListType} viewMode={viewMode} />
    </ExploreStateProvider>
  );
}

/**
 * Sends the explore state the entity's rows, as its fetch would.
 */
function receiveRows(): void {
  act(() =>
    exploreDispatch({
      payload: {
        listItems: LIST_ITEMS,
        loading: false,
        paginationResponse: {
          nextIndex: null,
          pageSize: 25,
          pages: 1,
          previousIndex: null,
          rows: LIST_ITEMS.length,
        },
      },
      type: ExploreActionKind.ProcessExploreResponse,
    }),
  );
}

/**
 * Returns the first card's toggle.
 * @returns The toggle.
 */
function getToggle(): HTMLElement {
  return screen.getByRole("button", { name: TOGGLE_NAME });
}

describe("explore table cards across view and entity switches", () => {
  beforeEach(() => {
    route = ALIGNMENTS;
  });

  it("keeps an entity's open card open after a switch through the graph view and another entity", () => {
    const { rerender } = render(
      <Explore entityListType={ALIGNMENTS} viewMode={VIEW_MODE.TABLE} />,
    );
    receiveRows();
    expect(getToggle().getAttribute("aria-expanded")).toBe("false");

    // Open the first card: the change goes through the explore state.
    fireEvent.click(getToggle());
    expect(getToggle().getAttribute("aria-expanded")).toBe("true");
    expect(exploreState.entityPageState[ALIGNMENTS].rowDisclosure).toEqual({
      "name:a": true,
    });

    // Switch to the graph view: the cards unmount.
    rerender(
      <Explore entityListType={ALIGNMENTS} viewMode={VIEW_MODE.GRAPH} />,
    );

    // Switch to Annotations, then back to the table view: its cards start closed.
    route = ANNOTATIONS;
    rerender(
      <Explore entityListType={ANNOTATIONS} viewMode={VIEW_MODE.GRAPH} />,
    );
    rerender(
      <Explore entityListType={ANNOTATIONS} viewMode={VIEW_MODE.TABLE} />,
    );
    receiveRows();
    expect(getToggle().getAttribute("aria-expanded")).toBe("false");

    // Switch back to Alignments: its cards are new, and its open card is still open.
    route = ALIGNMENTS;
    rerender(
      <Explore entityListType={ALIGNMENTS} viewMode={VIEW_MODE.TABLE} />,
    );
    receiveRows();

    expect(exploreState.tabValue).toBe(ALIGNMENTS);
    expect(getToggle().getAttribute("aria-expanded")).toBe("true");
    expect(exploreState.entityPageState[ALIGNMENTS].rowDisclosure).toEqual({
      "name:a": true,
    });
    expect(exploreState.entityPageState[ANNOTATIONS].rowDisclosure).toEqual({});
    // The cards never change expanded, which decides the desktop table's child rows.
    expect(table.getState().expanded).toBe(true);
  });
});

// Not in StrictMode, as in a production build: StrictMode's second mount can hide a change sent to the wrong entity.
describe("explore table expanded rows across view and entity switches", () => {
  beforeEach(() => {
    route = ALIGNMENTS;
  });

  it("keeps each entity's expanded rows in the explore state across a switch through the graph view and another entity", () => {
    const { rerender } = render(
      <Explore entityListType={ALIGNMENTS} viewMode={VIEW_MODE.TABLE} />,
    );
    receiveRows();

    // Collapse every group but one: the change goes through the explore state.
    act(() => table.setExpanded({ "name:a": true }));
    expect(exploreState.entityPageState[ALIGNMENTS].expanded).toEqual({
      "name:a": true,
    });
    expect(table.getState().expanded).toEqual({ "name:a": true });

    // Switch to the graph view, to Annotations, and back to the table view: Annotations has its own expanded rows.
    rerender(
      <Explore entityListType={ALIGNMENTS} viewMode={VIEW_MODE.GRAPH} />,
    );
    route = ANNOTATIONS;
    rerender(
      <Explore entityListType={ANNOTATIONS} viewMode={VIEW_MODE.GRAPH} />,
    );
    rerender(
      <Explore entityListType={ANNOTATIONS} viewMode={VIEW_MODE.TABLE} />,
    );
    receiveRows();
    expect(table.getState().expanded).toBe(true);

    // Switch back to Alignments: its expanded rows are as they were left.
    route = ALIGNMENTS;
    rerender(
      <Explore entityListType={ALIGNMENTS} viewMode={VIEW_MODE.TABLE} />,
    );
    receiveRows();

    expect(exploreState.tabValue).toBe(ALIGNMENTS);
    expect(table.getState().expanded).toEqual({ "name:a": true });
    expect(exploreState.entityPageState[ANNOTATIONS].expanded).toBe(true);
  });
});
