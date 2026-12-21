import { TableBody, ThemeProvider } from "@mui/material";
import { render, screen } from "@testing-library/react";
import { PinnedCell } from "../src/components/Table/components/TableCell/components/CollapsableCell/collapsableCell.styles";
import { GridTable } from "../src/components/Table/table.styles";
import { createAppTheme } from "../src/theme/theme";
import { getEmotionStyles, recordInsertedRules } from "./utils/emotionStyles";

const THEME = createAppTheme();
// The theme's sm-down media query, as `bpDownSm` writes it.
const BP_DOWN_SM = THEME.breakpoints.down("sm");

recordInsertedRules();

// On a phone, a collapsable table stacks each row as its pinned cell beside a toggle. Content wider than the row, such
// as a long chip, must shrink rather than widen the table past the screen.
describe("Collapsable table styles", () => {
  it("should let a collapsable table's column shrink below its widest row on a phone", () => {
    render(
      <ThemeProvider theme={THEME}>
        <GridTable collapsable gridTemplateColumns="1fr">
          <TableBody />
        </GridTable>
      </ThemeProvider>,
    );

    const phoneStyles = Object.entries(
      getEmotionStyles(screen.getByRole("table")),
    ).filter(
      ([key, styles]) =>
        key.startsWith(`${BP_DOWN_SM} &`) && "grid-template-columns" in styles,
    );

    expect(phoneStyles).toHaveLength(1);
    expect(phoneStyles[0][1]["grid-template-columns"]).toBe("minmax(0, 1fr)");
  });

  it("should let the pinned cell's children shrink below their own width", () => {
    render(
      <ThemeProvider theme={THEME}>
        <PinnedCell data-testid="pinned-cell" />
      </ThemeProvider>,
    );

    expect(
      getEmotionStyles(screen.getByTestId("pinned-cell"))["& >*"]["min-width"],
    ).toBe("0");
  });
});
