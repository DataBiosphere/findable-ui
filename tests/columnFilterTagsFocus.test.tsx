import { composeStories } from "@storybook/react";
import { act, render, screen, waitFor } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import * as stories from "../src/components/DataDictionary/components/Filters/stories/filters.stories";

const { WithTags } = composeStories(stories);

/**
 * Returns the chip for the given filter value.
 * @param value - Filter value.
 * @returns The chip.
 */
function getChip(value: string): HTMLElement {
  return screen.getByRole("button", { name: `Remove filter: ${value}` });
}

/**
 * Focuses the chip for the given filter value, presses the key on it, and waits for it to go.
 * @param value - Filter value.
 * @param key - Key to press, in user-event's keyboard syntax.
 */
async function removeChip(value: string, key: string): Promise<void> {
  act(() => getChip(value).focus());
  await userEvent.keyboard(key);
  await waitFor(() =>
    expect(
      screen.queryByRole("button", { name: `Remove filter: ${value}` }),
    ).toBeNull(),
  );
}

describe("ColumnFilterTags focus", () => {
  beforeEach(() => {
    render(<WithTags />);
  });

  it("should focus the other chip when one is deleted", async () => {
    await removeChip("Brain", "{Delete}");
    expect(document.activeElement).toBe(getChip("Lung"));
  });

  it("should focus the other chip when one is removed with Enter", async () => {
    await removeChip("Brain", "{Enter}");
    expect(document.activeElement).toBe(getChip("Lung"));
  });

  it("should focus the column's filter button when the last chip is deleted", async () => {
    await removeChip("Brain", "{Delete}");
    await removeChip("Lung", "{Delete}");
    expect(document.activeElement).toBe(
      screen.getByRole("button", { name: /^BioNetwork/ }),
    );
  });

  it("should focus the first column filter button on clear all", async () => {
    act(() => screen.getByRole("button", { name: "Clear all" }).focus());
    await userEvent.keyboard("{Enter}");
    await waitFor(() =>
      expect(screen.queryByRole("button", { name: "Clear all" })).toBeNull(),
    );
    expect(document.activeElement).toBe(
      screen.getByRole("button", { name: /^Required/ }),
    );
  });
});
