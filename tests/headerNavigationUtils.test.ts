import { Breakpoint } from "@mui/material";
import {
  SELECTED_MATCH,
  SelectedMatch,
} from "../src/components/Layout/components/Header/common/entities";
import { getNavigationLinks } from "../src/components/Layout/components/Header/common/utils";
import { isNavigationLinkSelected } from "../src/components/Layout/components/Header/components/Content/components/Navigation/common/utils";
import { NavLinkItem } from "../src/components/Layout/components/Header/components/Content/components/Navigation/navigation";

const URL_DATASETS = "/datasets";

/**
 * Returns the selected patterns of the single navigation link built from the given link.
 * @param navLinkItem - Configured navigation link.
 * @param breakpoint - Current breakpoint.
 * @returns the built link's selected patterns.
 */
function getSelectedPatterns(
  navLinkItem: NavLinkItem,
  breakpoint?: Breakpoint,
): string[] | undefined {
  const [link] = getNavigationLinks([navLinkItem], breakpoint);
  return link.selectedPatterns;
}

describe("getNavigationLinks", () => {
  describe("link with configured selected patterns", () => {
    const navLinkItem: NavLinkItem = {
      label: "My studies",
      selectedPatterns: ["^/donors"],
      url: URL_DATASETS,
    };

    it("keeps the configured patterns and adds the pattern built from the URL", () => {
      expect(getSelectedPatterns(navLinkItem)).toEqual([
        "^/donors",
        "^/datasets",
      ]);
    });

    it("selects the link on paths matching either pattern, and on no other path", () => {
      const selectedPatterns = getSelectedPatterns(navLinkItem);
      expect(isNavigationLinkSelected("/donors", selectedPatterns)).toBe(true);
      expect(isNavigationLinkSelected(URL_DATASETS, selectedPatterns)).toBe(
        true,
      );
      expect(isNavigationLinkSelected("/about", selectedPatterns)).toBe(false);
    });

    it("keeps the configured patterns at a breakpoint where selectedMatch is false", () => {
      const selectedMatch: SelectedMatch = { md: false };
      expect(
        getSelectedPatterns({ ...navLinkItem, selectedMatch }, "md"),
      ).toEqual(["^/donors"]);
    });

    it("does not change the configured link", () => {
      getNavigationLinks([navLinkItem]);
      expect(navLinkItem.selectedPatterns).toEqual(["^/donors"]);
    });
  });

  describe("link without configured selected patterns", () => {
    it("builds a starts-with pattern from the URL", () => {
      expect(
        getSelectedPatterns({ label: "Datasets", url: URL_DATASETS }),
      ).toEqual(["^/datasets"]);
    });

    it("builds an exact pattern from the URL when selectedMatch is EQUALS", () => {
      expect(
        getSelectedPatterns({
          label: "Datasets",
          selectedMatch: SELECTED_MATCH.EQUALS,
          url: URL_DATASETS,
        }),
      ).toEqual(["^/datasets$"]);
    });
  });

  it("adds a menu item's configured patterns to its parent's patterns", () => {
    expect(
      getSelectedPatterns({
        label: "Explore",
        menuItems: [
          {
            label: "My studies",
            selectedPatterns: ["^/donors"],
            url: URL_DATASETS,
          },
        ],
        url: "",
      }),
    ).toEqual(["^/donors", "^/datasets"]);
  });
});
