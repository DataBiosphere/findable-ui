import type { ChipProps } from "@mui/material";

type ChipPropsOptions = {
  COLOR: typeof COLOR;
  SIZE: typeof SIZE;
  VARIANT: typeof VARIANT;
};

const COLOR = {
  DEFAULT: "default",
  ERROR: "error",
  INFO: "info",
  PRIMARY: "primary",
  SECONDARY: "secondary",
  SUCCESS: "success",
  WARNING: "warning",
} as const satisfies Record<string, ChipProps["color"]>;

const SIZE = {
  MEDIUM: "medium",
  SMALL: "small",
} as const satisfies Record<string, ChipProps["size"]>;

const VARIANT = {
  FILLED: "filled",
  OUTLINED: "outlined",
} as const satisfies Record<string, ChipProps["variant"]>;

/**
 * MUI `Chip`'s prop values.
 * @deprecated Use `CHIP_PROPS` from `contracts/mui/Chip/constants`. `FilterChip`, `NTagChip` and `StatusChip` replace
 * the removed `filterTag`, `ntag` and `status` variants.
 */
export const CHIP_PROPS: ChipPropsOptions = {
  COLOR,
  SIZE,
  VARIANT,
};
