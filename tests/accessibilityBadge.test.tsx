import "@testing-library/jest-dom";
import { render, screen } from "@testing-library/react";
import { AccessibilityBadge } from "../src/components/Detail/components/AccessibilityBadge/accessibilityBadge";
import { STATUS_CHIP_PROPS } from "../src/contracts/cc/StatusChip/constants";
import { StatusChip } from "../src/contracts/cc/StatusChip/statusChip";
import { renderChipStyles } from "./utils/chipStyles";
import { recordInsertedRules } from "./utils/emotionStyles";

const CLASS_NAME = "app-badge";

const LABEL = "Access Granted";

recordInsertedRules();

describe("AccessibilityBadge", () => {
  it("should render its label", () => {
    render(
      <AccessibilityBadge
        badgeProps={{ color: STATUS_CHIP_PROPS.COLOR.SUCCESS, label: LABEL }}
      />,
    );
    expect(screen.getByText(LABEL)).toBeInTheDocument();
  });

  it("should draw its colour as a StatusChip", () => {
    // A plain MUI Chip with the same colour draws MUI's own filled success colours, not StatusChip's.
    expect(
      renderChipStyles(
        <AccessibilityBadge
          badgeProps={{ color: STATUS_CHIP_PROPS.COLOR.SUCCESS, label: LABEL }}
        />,
      ).root["&"],
    ).toEqual(
      renderChipStyles(
        <StatusChip color={STATUS_CHIP_PROPS.COLOR.SUCCESS} label={LABEL} />,
      ).root["&"],
    );
  });

  it("should apply its className to the chip's root", () => {
    // Apps restyle the badge with `&.MuiChip-root`, so the class must land on the chip's root.
    const { container } = render(
      <AccessibilityBadge
        badgeProps={{ color: STATUS_CHIP_PROPS.COLOR.SUCCESS, label: LABEL }}
        className={CLASS_NAME}
      />,
    );
    expect(container.querySelector(".MuiChip-root")).toHaveClass(CLASS_NAME);
  });

  it("should hide the chip when its fade is out", () => {
    // Fade sets its child's style and ref through StatusChip's props spread; the chip must receive them.
    const { container } = render(
      <AccessibilityBadge
        badgeProps={{ color: STATUS_CHIP_PROPS.COLOR.SUCCESS, label: LABEL }}
        fadeProps={{ in: false }}
      />,
    );
    expect(container.querySelector(".MuiChip-root")).toHaveStyle({
      visibility: "hidden",
    });
  });
});
