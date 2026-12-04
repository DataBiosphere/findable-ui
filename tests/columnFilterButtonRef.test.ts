import { getButtonRef } from "../src/components/DataDictionary/components/Filters/components/ColumnFilters/utils";
import type { ColumnFilterButtons } from "../src/components/DataDictionary/components/Filters/types";

const COLUMN_ID = "bioNetwork";

describe("getButtonRef", () => {
  it("returns no ref outside a provider", () => {
    expect(getButtonRef(null, COLUMN_ID)).toBeUndefined();
  });

  it("stores the button by column id, and removes it on cleanup", () => {
    const buttons: ColumnFilterButtons = new Map();
    const button = document.createElement("button");

    const cleanup = getButtonRef(buttons, COLUMN_ID)?.(button);
    expect(buttons.get(COLUMN_ID)).toBe(button);

    if (typeof cleanup !== "function") throw new Error("Expected a cleanup");
    cleanup();
    expect(buttons.has(COLUMN_ID)).toBe(false);
  });
});
