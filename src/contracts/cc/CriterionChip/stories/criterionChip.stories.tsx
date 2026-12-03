import { Typography } from "@mui/material";
import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Fragment } from "react";
import { fn } from "storybook/test";
import { TYPOGRAPHY_PROPS } from "../../../../styles/common/mui/typography";
import { CriterionChip } from "../criterionChip";

const meta = {
  args: {
    label: "Recommended",
    onClick: fn(),
    onDelete: fn(),
  },
  component: CriterionChip,
} satisfies Meta<typeof CriterionChip>;

export default meta;

type Story = StoryObj<typeof meta>;

export const DEFAULT: Story = {};

/**
 * A category and value label, as a research view draws an applied filter.
 */
export const CATEGORY_VALUE: Story = {
  args: {
    label: (
      <Fragment>
        <Typography
          color={TYPOGRAPHY_PROPS.COLOR.INK_LIGHT}
          component="span"
          variant={TYPOGRAPHY_PROPS.VARIANT.BODY_SMALL_400}
        >
          Bionetwork:{" "}
        </Typography>
        <Typography
          component="span"
          variant={TYPOGRAPHY_PROPS.VARIANT.BODY_SMALL_500}
        >
          Lung
        </Typography>
      </Fragment>
    ),
  },
};
