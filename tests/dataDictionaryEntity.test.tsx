import { jest } from "@jest/globals";
import { ThemeProvider } from "@mui/material";
import type { Row, Table } from "@tanstack/react-table";
import { render, screen } from "@testing-library/react";
import type { Attribute } from "../src/common/entities";
import { getEmotionStyles, recordInsertedRules } from "./utils/emotionStyles";

jest.unstable_mockModule("next/router", () => ({
  ...jest.requireActual<typeof import("next/router")>("next/router"),
  useRouter: jest.fn(() => ({ query: {} })),
}));
// The attributes table isn't under test, and needs a full TanStack table.
jest.unstable_mockModule(
  "../src/components/DataDictionary/components/Table/table",
  () => ({ Table: (): null => null }),
);

// Record Emotion's rules before any render inserts them.
recordInsertedRules();

const { createAppTheme } = await import("../src/theme/theme");
const { Entity } =
  await import("../src/components/DataDictionary/components/Entity/entity");

const CLASS_KEY = "data-access-policy";
const DESCRIPTION = "Information about who may access the data.";
// The style key for the theme's sm-down media query, as `bpDownSm` writes it.
const BP_DOWN_SM = `${createAppTheme().breakpoints.down("sm")} &`;

const ROW = {
  getValue: () => CLASS_KEY,
} as unknown as Row<Attribute>;

const TABLE = {
  options: {
    meta: { classMeta: { [CLASS_KEY]: { title: "Data Access Policy" } } },
  },
} as unknown as Table<Attribute>;

describe("DataDictionary Entity", () => {
  it("names the class's anchor link after the class title", () => {
    // The entity's styles read the app theme.
    render(
      <ThemeProvider theme={createAppTheme()}>
        <Entity row={ROW} table={TABLE} />
      </ThemeProvider>,
    );

    expect(
      screen.getByRole("link", { name: "Link to Data Access Policy" }),
    ).toBeTruthy();
  });

  it("insets the class description by 16px on each side below the sm breakpoint only", () => {
    const table = {
      options: {
        meta: {
          classMeta: {
            [CLASS_KEY]: {
              description: DESCRIPTION,
              title: "Data Access Policy",
            },
          },
        },
      },
    } as unknown as Table<Attribute>;
    render(
      <ThemeProvider theme={createAppTheme()}>
        <Entity row={ROW} table={table} />
      </ThemeProvider>,
    );

    const styles = getEmotionStyles(screen.getByText(DESCRIPTION));

    expect(styles[BP_DOWN_SM].margin).toBe("0 16px");
    // From sm up, the margin stays MUI Typography's default.
    expect(styles["&"].margin).toBe("0");
  });
});
