import { DrawerProps as MDrawerProps } from "@mui/material";

export const DEFAULT_DRAWER_PROPS: Partial<MDrawerProps> = {
  anchor: "right",
  disableEnforceFocus: true,
  disableScrollLock: true,
  hideBackdrop: true,
  slotProps: {
    paper: {
      elevation: 2,
    },
    transition: { appear: true },
  },
};
