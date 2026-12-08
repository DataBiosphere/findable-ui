import { DialogContentText, ThemeProvider, Typography } from "@mui/material";
import { render, screen } from "@testing-library/react";
import { PALETTE } from "../src/styles/common/constants/palette";
import { TYPOGRAPHY_PROPS } from "../src/styles/common/mui/typography";
import { createAppTheme } from "../src/theme/theme";
import { getEmotionStyles, recordInsertedRules } from "./utils/emotionStyles";

const THEME = createAppTheme();

recordInsertedRules();

/**
 * Returns the text colour Emotion wrote for an element's own class.
 * @param text - The element's text.
 * @returns The element's colour.
 */
function getColor(text: string): string {
  return getEmotionStyles(screen.getByText(text))["&"].color;
}

// MUI 9's Typography maps `color` only to palette keys with a `main` and to `text*` keys; the theme maps the ink paths.
describe("Typography ink colours", () => {
  it.each([
    [TYPOGRAPHY_PROPS.COLOR.INK_LIGHT, PALETTE.INK_LIGHT],
    [TYPOGRAPHY_PROPS.COLOR.INK_MAIN, PALETTE.INK_MAIN],
  ])("should colour Typography with %s", (color, expected) => {
    render(
      <ThemeProvider theme={THEME}>
        <Typography color={color}>Text</Typography>
      </ThemeProvider>,
    );

    expect(getColor("Text")).toBe(expected);
  });

  it("should colour DialogContentText, which renders a Typography, with ink.light", () => {
    render(
      <ThemeProvider theme={THEME}>
        <DialogContentText color={TYPOGRAPHY_PROPS.COLOR.INK_LIGHT}>
          Text
        </DialogContentText>
      </ThemeProvider>,
    );

    expect(getColor("Text")).toBe(PALETTE.INK_LIGHT);
  });
});
