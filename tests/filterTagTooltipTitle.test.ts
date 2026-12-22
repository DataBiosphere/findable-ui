import { SELECTED_VALUE_STATE } from "../src/common/categories/views/select/types";
import { getTooltipTitle } from "../src/components/Filter/components/FilterTag/utils";

const TOOLTIP = "Required isn't applied: this list only shows Granted.";

describe("getTooltipTitle", () => {
  it("should return a not applied tag's tooltip in place of the truncated label", () => {
    expect(
      getTooltipTitle(
        {
          label: "Required",
          onRemove: (): void => undefined,
          selectedState: SELECTED_VALUE_STATE.NOT_APPLIED,
          tooltip: TOOLTIP,
        },
        "Required",
      ),
    ).toBe(TOOLTIP);
  });

  it("should return the truncated label for a tag with no tooltip", () => {
    expect(
      getTooltipTitle(
        { label: "Required", onRemove: (): void => undefined },
        "Required",
      ),
    ).toBe("Required");
  });

  it("should return the truncated label for a fixed tag", () => {
    expect(
      getTooltipTitle(
        { label: "Granted", selectedState: SELECTED_VALUE_STATE.FIXED },
        null,
      ),
    ).toBeNull();
  });
});
