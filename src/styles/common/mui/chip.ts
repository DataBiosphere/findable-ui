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
  FILTER_TAG: "filterTag",
  OUTLINED: "outlined",
} as const satisfies Record<string, ChipProps["variant"]>;

/**
 * MUI `Chip`'s prop values, including findable-ui's `filterTag` variant.
 * @deprecated Use `CHIP_PROPS` from `contracts/mui/Chip/constants`. Its `VARIANT` has no `FILTER_TAG`: use `FilterChip`
 * for `filterTag`, and `NTagChip` and `StatusChip` in place of the removed `ntag` and `status` variants.
 */
export const CHIP_PROPS: ChipPropsOptions = {
  COLOR,
  SIZE,
  VARIANT,
};
