import { matchers } from "@emotion/jest";
import { ThemeProvider } from "@mui/material";
import { render, screen } from "@testing-library/react";
import { StyledToolbar } from "../src/components/Table/components/TableToolbar2/tableToolbar2.styles";
import { createAppTheme } from "../src/theme/theme";

expect.extend(matchers);

const TOOLBAR_TEST_ID = "toolbar";

describe("TableToolbar2 StyledToolbar", () => {
  it("wraps its contents onto a new row when they don't fit", () => {
    render(
      <ThemeProvider theme={createAppTheme()}>
        <StyledToolbar data-testid={TOOLBAR_TEST_ID} />
      </ThemeProvider>,
    );

    const toolbar = screen.getByTestId(TOOLBAR_TEST_ID);
    expect(toolbar).toHaveStyleRule("flex-wrap", "wrap");
    expect(toolbar).toHaveStyleRule("gap", "16px");
  });
});
