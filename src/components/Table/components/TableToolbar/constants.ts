import type { GridProps, SxProps, Theme } from "@mui/material";

export const GRID_SX = {
  alignItems: "center",
  gap: 2,
} as const satisfies SxProps<Theme>;

export const GRID_PROPS: GridProps = {
  container: true,
  direction: "row",
};
