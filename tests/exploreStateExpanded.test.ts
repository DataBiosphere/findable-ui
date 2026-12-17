import { jest } from "@jest/globals";
import type { ExpandedState } from "@tanstack/react-table";
import type { SiteConfig } from "../src/config/entities";
import type { ExploreState } from "../src/providers/exploreState";
import { resetExpandedAction } from "../src/providers/exploreState/actions/resetExpanded/action";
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
  it("calls a function updater with the current entity's expanded rows", () => {
    const state = createState({
      [ALIGNMENTS]: true,
      [ANNOTATIONS]: { g2: true },
    });
    const updater = jest.fn((): ExpandedState => ({ g1: false, g3: true }));

    const { entityPageState } = updateExpandedAction(state, {
      updaterOrValue: updater,
    });

    expect(updater).toHaveBeenCalledWith(true);
    expect(entityPageState[ALIGNMENTS].expanded).toEqual({
      g1: false,
      g3: true,
    });
  });

  it("sets a value's expanded rows on the current entity only, keeping its other state", () => {
    const state = createState({
      [ALIGNMENTS]: true,
      [ANNOTATIONS]: { g2: true },
    });

    const { entityPageState } = updateExpandedAction(state, {
      updaterOrValue: { g4: true },
    });

    expect(entityPageState[ALIGNMENTS]).toEqual({
      expanded: { g4: true },
      sorting: [{ desc: true, id: ALIGNMENTS }],
    });
    expect(entityPageState[ANNOTATIONS].expanded).toBe(
      state.entityPageState[ANNOTATIONS].expanded,
    );
  });
});

describe("resetExpandedAction", () => {
  it("collapses every entity's rows with the default state", () => {
    const state = createState({
      [ALIGNMENTS]: true,
      [ANNOTATIONS]: { g2: true },
      [SAMPLES]: { g5: true },
    });

    const { entityPageState } = resetExpandedAction(
      state,
      { defaultState: true },
      CONFIG,
    );

    expect(entityPageState[ALIGNMENTS].expanded).toEqual({});
    expect(entityPageState[ANNOTATIONS].expanded).toEqual({});
    expect(entityPageState[SAMPLES].expanded).toEqual({});
  });

  it("resets each entity's rows to its own initial expanded rows, keeping its other state", () => {
    const state = createState({
      [ALIGNMENTS]: {},
      [ANNOTATIONS]: { g6: true },
      [SAMPLES]: { g5: true },
    });

    const { entityPageState } = resetExpandedAction(state, {}, CONFIG);

    expect(entityPageState[ALIGNMENTS]).toEqual({
      expanded: true,
      sorting: [{ desc: true, id: ALIGNMENTS }],
    });
    expect(entityPageState[ANNOTATIONS].expanded).toEqual({ g2: true });
    expect(entityPageState[SAMPLES].expanded).toEqual({});
  });
});
