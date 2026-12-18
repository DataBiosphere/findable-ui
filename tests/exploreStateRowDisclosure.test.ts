import type { SiteConfig } from "../src/config/entities";
import { updateRowDisclosureAction } from "../src/providers/exploreState/actions/updateRowDisclosure/action";
import { initReducerArguments } from "../src/providers/exploreState/initializer/utils";

const ALIGNMENTS = "alignments";
const ANNOTATIONS = "annotations";

const CONFIG = {
  categoryGroupConfig: { categoryGroups: [], key: "default" },
  entities: [
    {
      list: { tableOptions: { initialState: { rowDisclosure: { a1: true } } } },
      route: ALIGNMENTS,
    },
    { list: {}, route: ANNOTATIONS },
  ],
} as unknown as SiteConfig;

describe("explore state row disclosure", () => {
  it("starts each entity from its table's initial row disclosure, or none", () => {
    const { entityPageState } = initReducerArguments(CONFIG, ALIGNMENTS, "");
    expect(entityPageState[ALIGNMENTS].rowDisclosure).toEqual({ a1: true });
    expect(entityPageState[ANNOTATIONS].rowDisclosure).toEqual({});
  });

  // During an entity switch the table can show one entity while the tab is
  // already another, so the change goes to the entity the payload names.
  it("updates the payload's entity, not the selected tab's", () => {
    const state = initReducerArguments(CONFIG, ANNOTATIONS, "");
    expect(state.tabValue).toBe(ANNOTATIONS);

    const next = updateRowDisclosureAction(state, {
      entityListType: ALIGNMENTS,
      updaterOrValue: (old) => ({ ...old, a2: true }),
    });

    expect(next.entityPageState[ALIGNMENTS].rowDisclosure).toEqual({
      a1: true,
      a2: true,
    });
    expect(next.entityPageState[ANNOTATIONS].rowDisclosure).toEqual({});
  });
});
