import { jest } from "@jest/globals";
import { ThemeProvider } from "@mui/material";
import "@testing-library/jest-dom";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";

const MENU_LABEL = "Explore";

// The open dialog renders the header toolbar, which reaches for the router.
jest.unstable_mockModule("next/router", () => ({
  ...jest.requireActual<typeof import("next/router")>("next/router"),
  default: { push: jest.fn() },
  useRouter: jest.fn(() => ({ asPath: "/", push: jest.fn() })),
}));

// navigation.tsx and the menu's navigation styles import each other (via
// NavigationDrawer), and the styles call styled(Navigation) at load time.
// Load the menu first, as header.tsx does, so Navigation is defined by then.
await import("../src/components/Layout/components/Header/components/Content/components/Actions/components/Menu/menu");

const { createAppTheme } = await import("../src/theme/theme");

const { NavigationDrawer } =
  await import("../src/components/Layout/components/Header/components/Content/components/Navigation/components/NavigationDrawer/navigationDrawer");

/**
 * Renders the navigation drawer and opens it with its nav button.
 * @returns The open dialog.
 */
function openDrawer(): HTMLElement {
  render(
    <ThemeProvider theme={createAppTheme()}>
      <NavigationDrawer isMenuIn menuItems={[]} menuLabel={MENU_LABEL} />
    </ThemeProvider>,
  );
  fireEvent.click(screen.getByRole("button", { name: MENU_LABEL }));
  return screen.getByRole("dialog");
}

describe("NavigationDrawer", () => {
  it("should open a dialog whose paper has no elevation", () => {
    const dialog = openDrawer();

    expect(dialog).toHaveClass("MuiPaper-elevation0");
  });

  it("should open the dialog with a slide transition", async () => {
    const dialog = openDrawer();
    const container = dialog.closest(".MuiDialog-container") as HTMLElement;

    // A slide ends its enter transition with no transform; MUI's default fade sets opacity instead.
    await waitFor(() => expect(container.style.transform).toBe("none"));
    expect(container.style.opacity).toBe("");
  });
});
