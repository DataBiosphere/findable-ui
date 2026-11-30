import { jest } from "@jest/globals";
import { render, screen } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import { createRef } from "react";
import {
  BIOLOGICAL_SEX,
  GENUS_SPECIES,
} from "../src/components/Filter/components/Filters/stories/constants";
import { SearchAllFilters } from "../src/components/Filter/components/SearchAllFilters/searchAllFilters";
import type { OnFilterFn } from "../src/hooks/useCategoryFilter";

// React 19 passes ref as a regular prop, so with forwardRef removed the ref Mui
// Autocomplete gives the listbox slot must still reach the list element. Autocomplete
// merges a slotProps.listbox ref with its own listbox ref, which it uses to scroll
// the highlighted option into view, so this ref arriving means Autocomplete's does too.
describe("SearchAllFilters listbox ref", () => {
  it("should forward the listbox ref to the list element", async () => {
    const user = userEvent.setup();
    const ref = createRef<HTMLUListElement>();
    render(
      <SearchAllFilters
        categoryViews={[BIOLOGICAL_SEX, GENUS_SPECIES]}
        onFilter={jest.fn<OnFilterFn>()}
        slotProps={{ listbox: { ref } }}
      />,
    );

    await user.click(screen.getByRole("combobox"));

    expect(ref.current).toBe(await screen.findByRole("listbox"));
  });
});
