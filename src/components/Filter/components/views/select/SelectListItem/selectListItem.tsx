import type { JSX } from "react";
import { Checkbox } from "../components/Checkbox/checkbox";
import { ListItemButton } from "../components/ListItemButton/listItemButton";
import { ListItemText } from "../components/ListItemText/listItemText";
import type { SelectListItemProps } from "./types";

/**
 * Select list item: a list item button containing a checkbox and text. The button is the item's one tab stop, so it carries the selected state as aria-pressed, from slotProps.listItemButton.selected unless set there.
 * @param props - Component props.
 * @param props.ref - Ref forwarded to the list item button element. A ref in slotProps.listItemButton reaches the same element and takes precedence over this one.
 * @param props.slotProps - Checkbox, list item button and list item text props.
 * @returns The select list item.
 */
export const SelectListItem = ({
  ref,
  slotProps,
}: SelectListItemProps): JSX.Element => {
  return (
    <ListItemButton
      aria-pressed={slotProps.listItemButton.selected}
      ref={ref}
      {...slotProps.listItemButton}
    >
      <Checkbox {...slotProps.checkbox} />
      <ListItemText {...slotProps.listItemText} />
    </ListItemButton>
  );
};
