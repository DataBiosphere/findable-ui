import { CloseRounded } from "@mui/icons-material";
import { Chip, Stack } from "@mui/material";
import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { fn } from "storybook/test";
import { CHIP_PROPS } from "../constants";
import { COLORS, SIZES } from "./constants";

const meta = {
  component: Chip,
} satisfies Meta<typeof Chip>;

export default meta;

type Story = StoryObj<typeof meta>;

export const DEFAULT: Story = {
  args: {
    color: CHIP_PROPS.COLOR.DEFAULT,
    label: "Chip",
    size: CHIP_PROPS.SIZE.SMALL,
    variant: CHIP_PROPS.VARIANT.FILLED,
  },
};

// One story per variant, not one for all: axe's time in the a11y test grows with the square of the chip count (#1364).
// Controls are off, as the render reads only the story's own variant.
const COMBINATIONS: Story = {
  parameters: { controls: { disable: true } },
  render: ({ variant }) => (
    <Stack sx={{ gap: 4, padding: 4 }}>
      {COLORS.map((color) =>
        SIZES.map((size) => (
          <Stack
            key={`${color}-${size}`}
            direction="row"
            sx={{ alignItems: "center", gap: 6 }}
          >
            <Chip
              color={color}
              label={`${variant} ${color} ${size}`}
              size={size}
              variant={variant}
            />
            <Chip
              color={color}
              deleteIcon={<CloseRounded />}
              label="Removable"
              onClick={fn()}
              onDelete={fn()}
              size={size}
              variant={variant}
            />
            <Chip
              color={color}
              deleteIcon={<CloseRounded />}
              disabled
              label="Disabled"
              onClick={fn()}
              onDelete={fn()}
              size={size}
              variant={variant}
            />
          </Stack>
        )),
      )}
    </Stack>
  ),
};

/**
 * Filled, in every colour and size: label only, removable, and removable but disabled.
 * Hover, press and tab through the removable chips to check each state against the Figma component.
 */
export const FILLED_COMBINATIONS: Story = {
  ...COMBINATIONS,
  args: { variant: CHIP_PROPS.VARIANT.FILLED },
};

/**
 * Outlined, in every colour and size: label only, removable, and removable but disabled.
 * Hover, press and tab through the removable chips to check each state against the Figma component.
 */
export const OUTLINED_COMBINATIONS: Story = {
  ...COMBINATIONS,
  args: { variant: CHIP_PROPS.VARIANT.OUTLINED },
};
