import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { RowDrawer } from "../rowDrawer";
import { PAGES, ROWS } from "./constants";
import { StoryTable } from "./storyTable";

const meta: Meta<typeof RowDrawer> = {
  component: RowDrawer,
};

export default meta;

type Story = StoryObj<typeof meta>;

/**
 * Clicking a row previews it in the drawer. Searching closes the preview, as a filter does in the explore view; when the
 * search hides the previewed row, the drawer still shows the row while it slides out.
 */
export const Default: Story = {
  render: () => <StoryTable pages={[ROWS]} />,
};

/**
 * "Next page" replaces the table's rows and closes the preview, as a server-side page change does. The drawer still shows
 * the previewed row while it slides out, although the next page doesn't have it.
 */
export const NewData: Story = {
  render: () => <StoryTable pages={PAGES} />,
};
