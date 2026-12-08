import { DialogProps as MDialogProps } from "@mui/material";
import { Slide } from "../components/Slide/slide";

export const DIALOG_PROPS: Partial<MDialogProps> = {
  fullScreen: true,
  hideBackdrop: true,
  keepMounted: false,
  slotProps: { paper: { elevation: 0 } },
  slots: { transition: Slide },
};
