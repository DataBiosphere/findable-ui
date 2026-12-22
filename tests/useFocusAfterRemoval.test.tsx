import { Chip, chipClasses } from "@mui/material";
import { act, render, screen, waitFor } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import { JSX, useRef, useState } from "react";
import { useFocusAfterRemoval } from "../src/hooks/useFocusAfterRemoval/hook";
import {
  buildPendingRemoval,
  getChips,
  settlePendingRemoval,
} from "../src/hooks/useFocusAfterRemoval/utils";

const ITEMS = ["Brain", "Heart", "Lung"];

/**
 * Test harness: a list of chips that removes an item in a later commit, after its chip is deleted, as the explore view
 * does. Outside the list, a fallback button and two buttons that remove the first item, one telling the
 * hook first and one not.
 * @param props - Harness props.
 * @param props.delay - Milliseconds before a removal lands; defaults to 0, the next task.
 * @param props.items - Items to start with.
 * @returns The harness.
 */
function Harness({
  delay = 0,
  items: initialItems,
}: {
  delay?: number;
  items: string[];
}): JSX.Element {
  const [items, setItems] = useState(initialItems);
  const fallbackRef = useRef<HTMLButtonElement>(null);
  const { containerRef, onRemoving } = useFocusAfterRemoval<HTMLDivElement>();
  const setRemoving = (removing: string): void => {
    setTimeout(
      () => setItems((prev) => prev.filter((item) => item !== removing)),
      delay,
    );
  };
  const remove = (item: string): void => {
    onRemoving(() => fallbackRef.current);
    setRemoving(item);
  };
  return (
    <>
      <button ref={fallbackRef}>Fallback</button>
      <button onClick={() => remove(items[0])}>Remove first</button>
      <button onClick={() => setRemoving(items[0])}>
        Remove first silently
      </button>
      <div ref={containerRef}>
        {items.map((item, i) => (
          <Chip
            key={`${item}${i}`}
            label={item}
            onDelete={() => remove(item)}
          />
        ))}
      </div>
    </>
  );
}

/**
 * Focuses the named chip and presses Delete on it.
 * @param name - Chip label.
 */
async function deleteChip(name: string): Promise<void> {
  act(() => screen.getByRole("button", { name }).focus());
  await userEvent.keyboard("{Delete}");
}

describe("useFocusAfterRemoval", () => {
  it("should focus the next chip when a middle chip is removed", async () => {
    render(<Harness items={ITEMS} />);
    await deleteChip("Heart");
    await waitFor(() => expect(screen.queryByText("Heart")).toBeNull());
    expect(document.activeElement).toBe(
      screen.getByRole("button", { name: "Lung" }),
    );
  });

  it("should focus the previous chip when the last chip is removed", async () => {
    render(<Harness items={ITEMS} />);
    await deleteChip("Lung");
    await waitFor(() => expect(screen.queryByText("Lung")).toBeNull());
    expect(document.activeElement).toBe(
      screen.getByRole("button", { name: "Heart" }),
    );
  });

  it("should focus the fallback when the only chip is removed", async () => {
    render(<Harness items={["Brain"]} />);
    await deleteChip("Brain");
    await waitFor(() => expect(screen.queryByText("Brain")).toBeNull());
    expect(document.activeElement).toBe(
      screen.getByRole("button", { name: "Fallback" }),
    );
  });

  // Removing the only chip, so the fallback would take focus if the removal were recorded.
  it("should leave focus alone when it isn't in the list", async () => {
    render(<Harness items={["Brain"]} />);
    const button = screen.getByRole("button", { name: "Remove first" });
    act(() => button.focus());
    await userEvent.keyboard("{Enter}");
    await waitFor(() => expect(screen.queryByText("Brain")).toBeNull());
    expect(document.activeElement).toBe(button);
  });

  // As when a removal waits on a request and the user tabs away meanwhile.
  it("should leave focus where the user moved it before the list shrinks", async () => {
    render(<Harness delay={100} items={ITEMS} />);
    await deleteChip("Heart");
    const elsewhere = screen.getByRole("button", { name: "Fallback" });
    act(() => elsewhere.focus());
    await waitFor(() => expect(screen.queryByText("Heart")).toBeNull());
    expect(document.activeElement).toBe(elsewhere);
  });

  it("should leave focus on another chip the user moved to before the list shrinks", async () => {
    render(<Harness delay={100} items={ITEMS} />);
    await deleteChip("Lung");
    const brain = screen.getByRole("button", { name: "Brain" });
    act(() => brain.focus());
    await waitFor(() => expect(screen.queryByText("Lung")).toBeNull());
    expect(document.activeElement).toBe(brain);
  });

  it("should forget a removal once it has moved focus", async () => {
    render(<Harness items={ITEMS} />);
    await deleteChip("Heart");
    await waitFor(() => expect(screen.queryByText("Heart")).toBeNull());
    const button = screen.getByRole("button", {
      name: "Remove first silently",
    });
    act(() => button.focus());
    await userEvent.keyboard("{Enter}");
    await waitFor(() => expect(screen.queryByText("Brain")).toBeNull());
    expect(document.activeElement).toBe(button);
  });
});

/**
 * Builds a list of chip elements in the document, plus a button outside it.
 * @param count - Number of chips.
 * @returns The list, its chips and the outside button.
 */
function buildList(count: number): {
  chips: HTMLElement[];
  list: HTMLElement;
  outside: HTMLButtonElement;
} {
  const list = document.createElement("div");
  const chips = Array.from({ length: count }, () => {
    const chip = document.createElement("div");
    chip.className = `${chipClasses.root} ${chipClasses.deletable}`;
    chip.tabIndex = 0;
    return list.appendChild(chip);
  });
  const outside = document.createElement("button");
  document.body.replaceChildren(list, outside);
  return { chips, list, outside };
}

describe("buildPendingRemoval", () => {
  it("should record nothing when focus isn't in the list", () => {
    const { list, outside } = buildList(2);
    outside.focus();
    expect(buildPendingRemoval(list, () => outside)).toBeNull();
  });

  it("should record the focused chip's position and the chip count", () => {
    const { chips, list, outside } = buildList(3);
    chips[1].focus();
    expect(buildPendingRemoval(list, () => outside)).toMatchObject({
      count: 3,
      index: 1,
    });
  });
});

describe("getChips", () => {
  it("should leave out a chip with no remove action", () => {
    const { chips, list } = buildList(2);
    const fixedChip = document.createElement("div");
    fixedChip.className = chipClasses.root;
    list.prepend(fixedChip);
    expect(getChips(list)).toEqual(chips);
  });
});

describe("settlePendingRemoval", () => {
  it("should keep the removal while the list hasn't shrunk", () => {
    const { list, outside } = buildList(2);
    const pending = {
      count: 2,
      focused: outside,
      getFallback: (): HTMLElement => outside,
      index: 0,
    };
    expect(settlePendingRemoval(list, pending)).toBe(pending);
  });

  it("should move focus when it is still on the element that held it", () => {
    const { chips, list, outside } = buildList(2);
    chips[1].focus();
    const pending = {
      count: 3,
      focused: chips[1],
      getFallback: (): HTMLElement => outside,
      index: 0,
    };
    settlePendingRemoval(list, pending);
    expect(document.activeElement).toBe(chips[0]);
  });

  it("should drop the removal once the list has shrunk", () => {
    const { chips, list, outside } = buildList(1);
    chips[0].focus();
    const pending = {
      count: 2,
      focused: chips[0],
      getFallback: (): HTMLElement => outside,
      index: 1,
    };
    expect(settlePendingRemoval(list, pending)).toBeNull();
    expect(document.activeElement).toBe(chips[0]);
  });
});
