import { jest } from "@jest/globals";
import "@testing-library/jest-dom";
import { fireEvent, render, screen } from "@testing-library/react";
import { IdentityCell } from "../src/components/Table/components/TableCell/components/IdentityCell/identityCell";
import { STATUS_CHIP_PROPS } from "../src/contracts/cc/StatusChip/constants";
import { PALETTE } from "../src/styles/common/constants/palette";
import { renderChipStyles } from "./utils/chipStyles";
import { recordInsertedRules } from "./utils/emotionStyles";

const CHIP_LABEL = "Homo sapiens";
const MUI_CHIP_ROOT = ".MuiChip-root";
const SUBTITLE_LABEL = "1000 Genomes Project";
const TITLE_LABEL = "ANV5_DONOR_0001";
const TOOLTIP_TITLE = "Organism type";
const URL = "https://www.example.com";

recordInsertedRules();

describe("IdentityCell", () => {
  describe("title", () => {
    it("should render plain text when the url is empty", () => {
      render(<IdentityCell title={{ label: TITLE_LABEL, url: "" }} />);
      const titleEl = screen.getByText(TITLE_LABEL);
      expect(titleEl.tagName).toBe("SPAN");
      expect(titleEl).not.toHaveAttribute("href");
      expect(titleEl).not.toHaveClass("MuiLink-root");
    });
  });

  describe("link clicks", () => {
    it.each([
      ["subtitle", SUBTITLE_LABEL],
      ["title", TITLE_LABEL],
    ])(
      "should run the consumer onClick on a %s link without reaching the row",
      (key, label) => {
        // preventDefault stops jsdom attempting to navigate.
        const onClick = jest.fn((event: { preventDefault: () => void }): void =>
          event.preventDefault(),
        );
        const onRowClick = jest.fn();
        render(
          <div onClick={onRowClick}>
            <IdentityCell {...{ [key]: { label, onClick, url: URL } }} />
          </div>,
        );

        fireEvent.click(screen.getByText(label));

        expect(onClick).toHaveBeenCalledTimes(1);
        expect(onRowClick).not.toHaveBeenCalled();
      },
    );

    it.each([
      ["subtitle", SUBTITLE_LABEL],
      ["title", TITLE_LABEL],
    ])(
      "should run a TypographyProps onClick on a %s link without reaching the row",
      (key, label) => {
        const onClick = jest.fn((event: { preventDefault: () => void }): void =>
          event.preventDefault(),
        );
        const onRowClick = jest.fn();
        render(
          <div onClick={onRowClick}>
            <IdentityCell
              {...{ [key]: { TypographyProps: { onClick }, label, url: URL } }}
            />
          </div>,
        );

        fireEvent.click(screen.getByText(label));

        expect(onClick).toHaveBeenCalledTimes(1);
        expect(onRowClick).not.toHaveBeenCalled();
      },
    );
  });

  describe("chips", () => {
    it("should use the tooltip as the chip's description, not its name", async () => {
      const { container } = render(
        <IdentityCell
          chips={[
            {
              label: CHIP_LABEL,
              slotProps: { tooltip: { title: TOOLTIP_TITLE } },
            },
          ]}
        />,
      );
      const chipEl = container.querySelector<HTMLElement>(MUI_CHIP_ROOT)!;

      fireEvent.mouseOver(chipEl);
      const tooltipEl = await screen.findByRole("tooltip");

      expect(tooltipEl).toHaveTextContent(TOOLTIP_TITLE);
      expect(chipEl).toHaveAttribute("aria-describedby", tooltipEl.id);
      expect(chipEl).toHaveAccessibleDescription(TOOLTIP_TITLE);
      expect(chipEl).not.toHaveAttribute("aria-label");
      expect(chipEl).not.toHaveAttribute("aria-labelledby");
    });

    it("should stop tooltip chip clicks reaching the row without making the chip a button", () => {
      const onRowClick = jest.fn();
      const { container } = render(
        <div onClick={onRowClick}>
          <IdentityCell
            chips={[
              {
                label: CHIP_LABEL,
                slotProps: { tooltip: { title: TOOLTIP_TITLE } },
              },
            ]}
          />
        </div>,
      );
      const chipEl = container.querySelector<HTMLElement>(MUI_CHIP_ROOT)!;

      fireEvent.click(chipEl);

      expect(onRowClick).not.toHaveBeenCalled();
      expect(chipEl).not.toHaveAttribute("role");
      expect(chipEl).not.toHaveClass("MuiChip-clickable");
    });

    it("should draw a chip with no colour as StatusChip's default colour", () => {
      // StatusChip's default text is ink.light; findable-ui's theme draws a plain grey Chip's text in ink.main.
      const { root } = renderChipStyles(
        <IdentityCell chips={[{ label: CHIP_LABEL }]} />,
      );
      expect(root["&"]["background-color"]).toBe(PALETTE.SMOKE_MAIN);
      expect(root["&"].color).toBe(PALETTE.INK_LIGHT);
    });

    it("should draw a chip's colour as StatusChip's", () => {
      const { root } = renderChipStyles(
        <IdentityCell
          chips={[
            { color: STATUS_CHIP_PROPS.COLOR.SUCCESS, label: CHIP_LABEL },
          ]}
        />,
      );
      expect(root["&"]["background-color"]).toBe(PALETTE.SUCCESS_LIGHT);
      expect(root["&"].color).toBe(PALETTE.SUCCESS_MAIN);
    });

    it("should pass a chip's tabIndex to the chip", () => {
      const { container } = render(
        <IdentityCell chips={[{ label: CHIP_LABEL, tabIndex: 0 }]} />,
      );
      expect(
        container.querySelector<HTMLElement>(MUI_CHIP_ROOT),
      ).toHaveAttribute("tabindex", "0");
    });

    it("should let chip clicks reach the row when there is no tooltip", () => {
      const onRowClick = jest.fn();
      const { container } = render(
        <div onClick={onRowClick}>
          <IdentityCell chips={[{ label: CHIP_LABEL }]} />
        </div>,
      );

      fireEvent.click(container.querySelector<HTMLElement>(MUI_CHIP_ROOT)!);

      expect(onRowClick).toHaveBeenCalledTimes(1);
    });
  });
});
