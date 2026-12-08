import type { GridProps, SxProps, Theme } from "@mui/material";

export const GRID_PROPS: GridProps = {
  container: true,
};

export const GRID_SX = {
  flexDirection: "column",
  flexWrap: "nowrap",
} as const satisfies SxProps<Theme>;
