import { Box } from "@mui/material";
import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import type { JSX } from "react";
import { fn } from "storybook/test";
import { LOREM_IPSUM } from "../../../../storybook/loremIpsum";
import { FilterChip } from "../filterChip";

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
} satisfies Meta<typeof FilterChip>;

export default meta;

type Story = StoryObj<typeof meta>;

export const DEFAULT: Story = {};

/**
 * A label wider than the chip's container, which truncates with an ellipsis.
 */
export const LONG_LABEL: Story = {
  args: {
    label: LOREM_IPSUM.LONG,
  },
};
