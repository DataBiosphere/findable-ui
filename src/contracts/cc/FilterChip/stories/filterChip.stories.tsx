import { Box, Stack } from "@mui/material";
import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import type { JSX } from "react";
import { fn } from "storybook/test";
import { LOREM_IPSUM } from "../../../../storybook/loremIpsum";
import { FILTER_CHIP_STATUS } from "../constants";
import { FilterChip } from "../filterChip";
import type { RemovableFilterChipProps } from "../types";

const meta = {
  args: {
    label: "male",
    onClick: fn(),
    onDelete: fn(),
  },
  component: FilterChip,
  decorators: [
    // The width of the explore view's filter tags, so a long label truncates as it does there.
    (Story): JSX.Element => (
      <Box sx={{ width: 232 }}>
        <Story />
      </Box>
    ),
  ],
} satisfies Meta<RemovableFilterChipProps>;

export default meta;

type Story = StoryObj<typeof meta>;

export const DEFAULT: Story = {};

/**
 * A fixed filter: the list is always limited to it, so it has no close icon and can't be removed.
 */
export const FIXED: Story = {
  args: {
    label: "Granted",
  },
  render: ({ label }): JSX.Element => (
    <FilterChip label={label} status={FILTER_CHIP_STATUS.FIXED} />
  ),
};

/**
 * A label wider than the chip's container, which truncates with an ellipsis.
 */
export const LONG_LABEL: Story = {
  args: {
    label: LOREM_IPSUM.LONG,
  },
};

/**
 * A filter the user chose that a fixed filter on the same category replaces: drawn grey, and still removable.
 */
export const NOT_APPLIED: Story = {
  args: {
    label: "Required",
    status: FILTER_CHIP_STATUS.NOT_APPLIED,
  },
};

/**
 * Each status side by side: applied, not applied and fixed, as the Access filter shows them on a list fixed to
 * "Granted" when the user has also chosen "Required" and "Open".
 */
export const STATUSES: Story = {
  render: ({ onClick, onDelete }): JSX.Element => (
    <Stack direction="row" sx={{ flexWrap: "wrap", gap: 1 }}>
      <FilterChip label="Open" onClick={onClick} onDelete={onDelete} />
      <FilterChip
        label="Required"
        onClick={onClick}
        onDelete={onDelete}
        status={FILTER_CHIP_STATUS.NOT_APPLIED}
      />
      <FilterChip label="Granted" status={FILTER_CHIP_STATUS.FIXED} />
    </Stack>
  ),
};
