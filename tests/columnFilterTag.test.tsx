import { jest } from "@jest/globals";
import { ThemeProvider } from "@mui/material";
import type { Column } from "@tanstack/react-table";
import { fireEvent, render, screen } from "@testing-library/react";
import { ColumnFilterTag } from "../src/components/Table/components/TableFeatures/ColumnFilter/components/ColumnFilterTag/columnFilterTag";
import { createAppTheme } from "../src/theme/theme";

type Updater = (old: unknown[] | undefined) => unknown[] | undefined;

const VALUES = ["Brain", "Lung"];

/**
 * Renders column filter tags for a column filtered by `VALUES`.
 * @param className - Class name for each chip.
 * @returns The column's setFilterValue mock.
 */
function renderColumnFilterTag(
  className?: string,
): jest.Mock<(updater: Updater) => void> {
  const setFilterValue = jest.fn<(updater: Updater) => void>();
  const column = {
    getFilterValue: () => VALUES,
    setFilterValue,
  } as unknown as Column<unknown>;
  render(
    <ThemeProvider theme={createAppTheme()}>
      <ColumnFilterTag className={className} column={column} />
    </ThemeProvider>,
  );
  return setFilterValue;
}

/**
 * Returns the filter value the last setFilterValue call would set.
 * @param setFilterValue - The column's setFilterValue mock.
 * @returns The new filter value.
 */
function getNextFilterValue(
  setFilterValue: jest.Mock<(updater: Updater) => void>,
): unknown[] | undefined {
  return setFilterValue.mock.calls[0][0](VALUES);
}

describe("ColumnFilterTag", () => {
  it("should draw one chip per filter value", () => {
    renderColumnFilterTag();
    expect(screen.getByText("Brain")).toBeTruthy();
    expect(screen.getByText("Lung")).toBeTruthy();
  });
  it("should name each chip as removing its filter value", () => {
    renderColumnFilterTag();
    expect(
      screen.getByRole("button", { name: "Remove filter: Brain" }),
    ).toBeTruthy();
    expect(
      screen.getByRole("button", { name: "Remove filter: Lung" }),
    ).toBeTruthy();
  });

  it("should pass its className to each chip", () => {
    renderColumnFilterTag("tag");
    for (const value of VALUES) {
      expect(
        screen.getByText(value).closest(".MuiChip-root")?.classList,
      ).toContain("tag");
    }
  });

  it("should remove a value when its chip is clicked", () => {
    const setFilterValue = renderColumnFilterTag();
    fireEvent.click(screen.getByText("Brain"));
    expect(setFilterValue).toHaveBeenCalledTimes(1);
    expect(getNextFilterValue(setFilterValue)).toEqual(["Lung"]);
  });

  it("should remove a value when its delete icon is clicked", () => {
    const setFilterValue = renderColumnFilterTag();
    const chip = screen.getByText("Lung").closest(".MuiChip-root") as Element;
    fireEvent.click(chip.querySelector(".MuiChip-deleteIcon") as Element);
    expect(setFilterValue).toHaveBeenCalledTimes(1);
    expect(getNextFilterValue(setFilterValue)).toEqual(["Brain"]);
  });
});
