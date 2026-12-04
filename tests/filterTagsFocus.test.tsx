import { act, render, screen, waitFor } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import { JSX, useState } from "react";
import { Filter } from "../src/components/Filter/components/Filter/filter";
import { SELECT_ARGS } from "../src/components/Filter/components/Filter/stories/args";
import { FilterTags } from "../src/components/Filter/components/FilterTags/filterTags";

const LABELS = ["Homo sapiens", "Mus musculus"];

/**
 * Test harness: a category filter whose tags remove their value in a later commit, after the tag is deleted, as the
 * explore view does.
 * @returns The harness.
 */
function Harness(): JSX.Element {
  const [labels, setLabels] = useState(LABELS);
  const setRemoving = (removing: string): void => {
    setTimeout(() =>
      setLabels((prev) => prev.filter((label) => label !== removing)),
    );
  };
  return (
    <Filter
      {...SELECT_ARGS}
      tags={
        <FilterTags
          tags={labels.map((label) => ({
            label,
            onRemove: () => setRemoving(label),
          }))}
        />
      }
    />
  );
}

/**
 * Returns the tag for the given label.
 * @param label - Tag label.
 * @returns The tag.
 */
function getTag(label: string): HTMLElement {
  return screen.getByRole("button", { name: `Remove filter: ${label}` });
}

/**
 * Focuses the tag for the given label, presses Delete on it, and waits for it to go.
 * @param label - Tag label.
 */
async function deleteTag(label: string): Promise<void> {
  act(() => getTag(label).focus());
  await userEvent.keyboard("{Delete}");
  await waitFor(() =>
    expect(
      screen.queryByRole("button", { name: `Remove filter: ${label}` }),
    ).toBeNull(),
  );
}

describe("FilterTags focus", () => {
  it("should focus the other tag when the first is removed", async () => {
    render(<Harness />);
    await deleteTag(LABELS[0]);
    expect(document.activeElement).toBe(getTag(LABELS[1]));
  });

  it("should focus the category's label when the last tag is removed", async () => {
    render(<Harness />);
    await deleteTag(LABELS[0]);
    await deleteTag(LABELS[1]);
    expect(document.activeElement).toBe(
      screen.getByRole("button", { name: /^Genus Species/ }),
    );
  });
});
