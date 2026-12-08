import { ListItemTextProps } from "@mui/material";

export const LIST_ITEM_TEXT_PROPS: Partial<ListItemTextProps> = {
  slotProps: {
    primary: {
      color: "primary",
      component: "span",
      variant: "inherit",
    },
  },
};
