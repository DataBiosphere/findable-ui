import { afterEach, beforeEach, jest } from "@jest/globals";
import "@testing-library/jest-dom";
import { act, fireEvent, render, screen } from "@testing-library/react";
import type { DataDictionaryAnnotation } from "../src/common/entities";
import {
  FilterLabel,
  type FilterLabelProps,
} from "../src/components/Filter/components/FilterLabel/filterLabel";
import { SURFACE_TYPE } from "../src/components/Filter/components/surfaces/types";

const ANNOTATION: DataDictionaryAnnotation = {
  description: "Organism the sample was taken from.",
  label: "Organism annotation",
};
const LABEL = "Organism";
const PANEL_ID = "filter-panel";

/**
 * Renders a closed filter label in the drawer, with the given props overriding those defaults.
 * @param props - Props overriding the defaults.
 */
function renderFilterLabel(props: Partial<FilterLabelProps> = {}): void {
  render(
    <FilterLabel
      isOpen={false}
      label={LABEL}
      onClick={jest.fn()}
      surfaceType={SURFACE_TYPE.DRAWER}
      {...props}
    />,
  );
}

describe("FilterLabel", () => {
  // The panel is a Popper in a portal behind a backdrop — a floating dialog,
  // not a region expanding in place — so the label has to declare a popup.
  it("should declare that the label opens a dialog", () => {
    renderFilterLabel({ panelId: PANEL_ID });
    const label = screen.getByRole("button", { expanded: false, name: LABEL });
    expect(label.getAttribute("aria-haspopup")).toBe("dialog");
  });

  // A disabled label cannot open the panel, so no expanded state is offered;
  // this matches how CollapsableCell treats its disabled toggle.
  it("should omit expanded state and controls while disabled", () => {
    renderFilterLabel({ disabled: true, panelId: PANEL_ID });
    const label = screen.getByRole("button", { name: LABEL });
    expect(label.hasAttribute("aria-expanded")).toBe(false);
    expect(label.hasAttribute("aria-controls")).toBe(false);
    expect(label.getAttribute("aria-haspopup")).toBe("dialog");
  });

  it("should reference the panel only once it is open", () => {
    renderFilterLabel({ isOpen: true, panelId: PANEL_ID });
    expect(
      screen
        .getByRole("button", { expanded: true, name: LABEL })
        .getAttribute("aria-controls"),
    ).toBe(PANEL_ID);
  });

  // panelId is optional so the component stays usable standalone.
  it("should still announce expanded state without a panel id", () => {
    renderFilterLabel({ isOpen: true });
    const label = screen.getByRole("button", { expanded: true, name: LABEL });
    expect(label.getAttribute("aria-controls")).toBeNull();
  });

  describe("tooltip", () => {
    beforeEach(() => {
      jest.useFakeTimers();
    });

    afterEach(() => {
      jest.useRealTimers();
    });

    /**
     * Hovers the label and runs past the tooltip's enter delay.
     */
    function hoverLabel(): void {
      fireEvent.mouseOver(screen.getByRole("button", { name: LABEL }));
      act(() => {
        jest.runAllTimers();
      });
    }

    // In the drawer, the tooltip opens beside the drawer over the page and
    // shifts it, so the drawer shows no tooltip.
    it("should show no tooltip in the drawer", () => {
      renderFilterLabel({
        annotation: ANNOTATION,
        surfaceType: SURFACE_TYPE.DRAWER,
      });
      hoverLabel();
      expect(screen.queryByRole("tooltip")).toBeNull();
    });

    // While the panel is open, the tooltip would sit beside the panel.
    it("should show no tooltip in the menu while the panel is open", () => {
      renderFilterLabel({
        annotation: ANNOTATION,
        isOpen: true,
        surfaceType: SURFACE_TYPE.MENU,
      });
      hoverLabel();
      expect(screen.queryByRole("tooltip")).toBeNull();
    });

    it("should show the annotation in a tooltip in the menu", () => {
      renderFilterLabel({
        annotation: ANNOTATION,
        surfaceType: SURFACE_TYPE.MENU,
      });
      hoverLabel();
      const tooltip = screen.getByRole("tooltip");
      expect(tooltip).toHaveTextContent(ANNOTATION.label);
      expect(tooltip).toHaveTextContent(ANNOTATION.description);
    });
  });
});
