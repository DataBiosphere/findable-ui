import { jest } from "@jest/globals";
import type { ExpandedState } from "@tanstack/react-table";
import type { SiteConfig } from "../src/config/entities";
import type { ExploreState } from "../src/providers/exploreState";
import { updateExpandedAction } from "../src/providers/exploreState/actions/updateExpanded/action";
import { initReducerArguments } from "../src/providers/exploreState/initializer/utils";

const ALIGNMENTS = "alignments";
const ANNOTATIONS = "annotations";
const SAMPLES = "samples";

// Alignments opens every group row, annotations opens one, and samples sets no initial expanded rows.
const CONFIG = {
  categoryGroupConfig: { categoryGroups: [], key: "shared" },
  entities: [
    {
      list: { tableOptions: { initialState: { expanded: true } } },
      route: ALIGNMENTS,
    },
    {
      list: { tableOptions: { initialState: { expanded: { g2: true } } } },
      route: ANNOTATIONS,
    },
    { list: {}, route: SAMPLES },
  ],
} as unknown as SiteConfig;

/**
 * Returns an explore state on the alignments tab, with each entity's expanded rows.
 * @param expanded - Expanded rows, by entity.
 * @returns Explore state.
 */
function createState(expanded: Record<string, ExpandedState>): ExploreState {
  return {
    entityPageState: Object.fromEntries(
      Object.entries(expanded).map(([route, value]) => [
        route,
        { expanded: value, sorting: [{ desc: true, id: route }] },
      ]),
    ),
    tabValue: ALIGNMENTS,
  } as unknown as ExploreState;
}

describe("explore state expanded rows", () => {
  it("seeds each entity's expanded rows from its initial state, or none", () => {
    const { entityPageState } = initReducerArguments(CONFIG, ALIGNMENTS, "[]");

    expect(entityPageState[ALIGNMENTS].expanded).toBe(true);
    expect(entityPageState[ANNOTATIONS].expanded).toEqual({ g2: true });
    expect(entityPageState[SAMPLES].expanded).toEqual({});
  });
});

describe("updateExpandedAction", () => {
  it("calls a function updater with the payload entity's expanded rows", () => {
    const state = createState({
      [ALIGNMENTS]: true,
      [ANNOTATIONS]: { g2: true },
    });
    const updater = jest.fn((): ExpandedState => ({ g1: false, g3: true }));

    const { entityPageState } = updateExpandedAction(state, {
      entityListType: ALIGNMENTS,
      updaterOrValue: updater,
    });

    expect(updater).toHaveBeenCalledWith(true);
    expect(entityPageState[ALIGNMENTS].expanded).toEqual({
      g1: false,
      g3: true,
    });
  });

  // The state is on the alignments tab, as during an entity switch whose table renders before the tab catches up.
  it("sets a value's expanded rows on the payload entity only, keeping its other state, while the tab is another", () => {
    const state = createState({
      [ALIGNMENTS]: true,
      [ANNOTATIONS]: { g2: true },
    });

    const { entityPageState } = updateExpandedAction(state, {
      entityListType: ANNOTATIONS,
      updaterOrValue: { g4: true },
    });

    expect(entityPageState[ANNOTATIONS]).toEqual({
      expanded: { g4: true },
      sorting: [{ desc: true, id: ANNOTATIONS }],
    });
    expect(entityPageState[ALIGNMENTS].expanded).toBe(
      state.entityPageState[ALIGNMENTS].expanded,
    );
  });
});
