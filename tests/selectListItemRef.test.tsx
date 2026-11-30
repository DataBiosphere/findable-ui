import { render, screen } from "@testing-library/react";
import { createRef } from "react";
import { SelectListItem } from "../src/components/Filter/components/views/select/SelectListItem/selectListItem";
import { ListItemButton } from "../src/components/Filter/components/views/select/components/ListItemButton/listItemButton";

// React 19 passes ref as a regular prop, so with forwardRef removed the ref
// must still reach each component's button element.
describe("Select list item refs", () => {
  it("should forward ref to the list item button element", () => {
    const ref = createRef<HTMLDivElement>();
    render(<ListItemButton ref={ref}>Clear All</ListItemButton>);
    expect(ref.current).toBe(screen.getByRole("button"));
  });

  it("should forward ref to the select list item's button element", () => {
    const ref = createRef<HTMLDivElement>();
    render(
      <SelectListItem
        ref={ref}
        slotProps={{
          checkbox: {},
          listItemButton: {},
          listItemText: { primary: "Term", secondary: "1" },
        }}
      />,
    );
    expect(ref.current).toBe(screen.getByRole("button"));
  });
});
