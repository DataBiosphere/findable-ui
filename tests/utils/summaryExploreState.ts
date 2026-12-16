import type { ExploreState } from "../../src/providers/exploreState";

/**
 * Builds the parts of explore state that the summary's query key reads: each entity's filter group, and each group's
 * filters. The top-level `filterState` is the current tab's copy, which the summary doesn't read.
 * @param groupByEntity - Filter group of each entity list type.
 * @param filtersByGroup - Filters of each filter group.
 * @param filterState - Top-level filters, the current tab's copy.
 * @returns Explore state, with only those parts set.
 */
export function buildSummaryExploreState(
  groupByEntity: Record<string, string>,
  filtersByGroup: Record<string, ExploreState["filterState"]>,
  filterState: ExploreState["filterState"] = [],
): ExploreState {
  return {
    entityPageState: Object.fromEntries(
      Object.entries(groupByEntity).map(([entity, group]) => [
        entity,
        { categoryGroupConfigKey: group },
      ]),
    ),
    entityStateByCategoryGroupConfigKey: new Map(
      Object.entries(filtersByGroup).map(([group, filters]) => [
        group,
        { filterState: filters },
      ]),
    ),
    filterState,
  } as unknown as ExploreState;
}
