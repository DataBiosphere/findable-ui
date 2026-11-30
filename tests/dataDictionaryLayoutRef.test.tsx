import { ThemeProvider } from "@mui/material";
import { render } from "@testing-library/react";
import { createRef, type ReactNode } from "react";
import { EntitiesLayout } from "../src/components/DataDictionary/components/Layout/components/EntitiesLayout/entitiesLayout";
import { FiltersLayout } from "../src/components/DataDictionary/components/Layout/components/FiltersLayout/filtersLayout";
import { createAppTheme } from "../src/theme/theme";

const THEME = createAppTheme();

/**
 * Renders the given layout inside the app theme, which its styles' breakpoints need.
 * @param layout - Layout element to render.
 * @returns The render result's container.
 */
function renderInTheme(layout: ReactNode): HTMLElement {
  return render(<ThemeProvider theme={THEME}>{layout}</ThemeProvider>)
    .container;
}

// React 19 passes ref as a regular prop, so with forwardRef removed the ref
// must still reach each layout's root element.
describe("DataDictionary layout refs", () => {
  // In the data dictionary, Fade passes its own ref to the entities layout
  // as this prop, to run the fade-in.
  it("should forward ref to the entities layout element", () => {
    const ref = createRef<HTMLDivElement>();
    const container = renderInTheme(
      <EntitiesLayout ref={ref}>Entities</EntitiesLayout>,
    );
    expect(ref.current).toBe(container.firstChild);
  });

  // The data dictionary measures the filters through this ref, so deep links
  // scroll clear of the sticky filters.
  it("should forward ref to the filters layout element", () => {
    const ref = createRef<HTMLDivElement>();
    const container = renderInTheme(
      <FiltersLayout ref={ref}>Filters</FiltersLayout>,
    );
    expect(ref.current).toBe(container.firstChild);
  });
});
