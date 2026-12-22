import { Box } from "@mui/material";
import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { JSX } from "react";
import type { CategoryTag } from "../../../../../common/entities";
import { FilterTag } from "../filterTag";
import {
  DEFAULT_ARGS,
  FIXED_ARGS,
  NOT_APPLIED_ARGS,
  WITH_ELLIPSIS_ARGS,
  WITH_RANGE_ARGS,
} from "./args";

// Typed on the removable tag, whose args the controls edit; the fixed story renders its own tag.
const meta: Meta<CategoryTag> = {
  component: FilterTag,
  decorators: [
    (Story): JSX.Element => (
      <Box sx={{ width: 232 }}>
        <Story />
      </Box>
    ),
  ],
};

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: DEFAULT_ARGS,
};

export const Fixed: Story = {
  render: (): JSX.Element => <FilterTag {...FIXED_ARGS} />,
};

export const NotApplied: Story = {
  args: NOT_APPLIED_ARGS,
};

export const WithEllipsis: Story = {
  args: WITH_ELLIPSIS_ARGS,
};

export const WithRange: Story = {
  args: WITH_RANGE_ARGS,
};
