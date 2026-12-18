import { jest } from "@jest/globals";
import type { GroupingState } from "@tanstack/react-table";
import type { ExploreState } from "../src/providers/exploreState";
import { buildNextGrouping } from "../src/providers/exploreState/actions/updateGrouping/utils";

const TAB = "files";

/**
 * Returns an explore state whose current entity has the given grouping.
 * @param grouping - Grouping of the current entity.
 * @returns Explore state.
 */
function createState(grouping: GroupingState): ExploreState {
  return {
    entityPageState: { [TAB]: { grouping } },
    tabValue: TAB,
  } as unknown as ExploreState;
}

describe("buildNextGrouping", () => {
  it("returns a value updater's grouping", () => {
    expect(buildNextGrouping(createState(["organism"]), ["format"])).toEqual([
      "format",
    ]);
  });

  it("calls a function updater with the current entity's grouping", () => {
    const updater = jest.fn((old: GroupingState) => [...old, "format"]);
    const grouping = buildNextGrouping(createState(["organism"]), updater);
    expect(updater).toHaveBeenCalledWith(["organism"]);
    // Explore state keeps one grouped column: the last one.
    expect(grouping).toEqual(["format"]);
  });

  it("returns no grouping when the updater clears it", () => {
    expect(buildNextGrouping(createState(["organism"]), () => [])).toEqual([]);
  });
});
