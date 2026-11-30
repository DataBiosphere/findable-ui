import type { ComponentProps, Ref } from "react";
import type { Checkbox } from "../components/Checkbox/checkbox";
import type { ListItemButton } from "../components/ListItemButton/listItemButton";
import type { ListItemText } from "../components/ListItemText/listItemText";

/**
 * Props for the SelectListItem component.
 */
export interface SelectListItemProps {
  ref?: Ref<HTMLDivElement>;
  slotProps: SlotProps;
}

/**
 * Slot props for the SelectListItem component's checkbox, list item button and list item text.
 */
export interface SlotProps {
  checkbox: ComponentProps<typeof Checkbox>;
  listItemButton: ComponentProps<typeof ListItemButton>;
  listItemText: ComponentProps<typeof ListItemText>;
}
