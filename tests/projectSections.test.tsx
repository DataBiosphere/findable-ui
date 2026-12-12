import { ThemeProvider } from "@mui/material";
import { render } from "@testing-library/react";
import { Details } from "../src/components/Project/components/Details/details";
import { SupplementaryLinks } from "../src/components/Project/components/SupplementaryLinks/supplementaryLinks";
import { createAppTheme } from "../src/theme/theme";
import { getEmotionStyles, recordInsertedRules } from "./utils/emotionStyles";

const THEME = createAppTheme();

recordInsertedRules();

describe("Project sections", () => {
  it("should stack each Details key above its value, inside the section, wrapping long text and keeping the text cursor", () => {
    const { container } = render(
      <ThemeProvider theme={THEME}>
        <Details
          keyValuePairs={
            new Map([
              ["Portal", "CELLxGENE"],
              ["Species", "Human"],
            ])
          }
          title="Details"
        />
      </ThemeProvider>,
    );
    const rows = [...container.querySelectorAll(".MuiBox-root")];

    expect(rows.map((row) => row.textContent)).toEqual([
      "PortalCELLxGENE",
      "SpeciesHuman",
    ]);
    for (const row of rows) {
      expect(getEmotionStyles(row)["&"]).toMatchObject({
        display: "flex",
        "flex-direction": "column",
        "min-width": "0",
        "overflow-wrap": "anywhere",
      });
      // Without a keyValueFn, the row sets no cursor, so its text keeps the text cursor.
      expect(getEmotionStyles(row)["&"]).not.toHaveProperty("cursor");
    }
  });

  // Spacing 2: the theme writes spacing as a multiple of its --spacing variable.
  it("should space the SupplementaryLinks text and list apart", () => {
    const { container } = render(
      <ThemeProvider theme={THEME}>
        <SupplementaryLinks
          supplementaryLinks={["https://a.example", "https://b.example"]}
        />
      </ThemeProvider>,
    );
    const stack = container.querySelector(".MuiStack-root");
    if (!stack) throw new Error("No element matches .MuiStack-root");

    expect(getEmotionStyles(stack)["&"]).toMatchObject({
      gap: "calc(2 * var(--spacing))",
    });
  });
});
