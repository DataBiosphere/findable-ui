import { Box } from "@mui/material";
import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { JSX } from "react";
import { ColumnFilterTags } from "../components/ColumnFilterTags/columnFilterTags";
import { Filters } from "../filters";
import { ColumnFilterButtonsProvider } from "../provider";
import type { FiltersProps } from "../types";
import { DOWNLOAD, WITH_TAGS_FILTER_STORE } from "./constants";
import { useMockTable } from "./hook";

const meta: Meta<typeof Filters> = {
  component: Filters,
  decorators: [
    (Story): JSX.Element => (
      <Box sx={{ width: 600 }}>
        <Story />
      </Box>
    ),
  ],
};

export default meta;

type Story = StoryObj<typeof meta>;

const DefaultStory = ({
  download,
}: Pick<FiltersProps, "download">): JSX.Element => {
  const table = useMockTable();
  return <Filters download={download} table={table} />;
};

const WithTagsStory = (): JSX.Element => {
  const table = useMockTable(WITH_TAGS_FILTER_STORE);
  return (
    <ColumnFilterButtonsProvider>
      <Filters table={table} />
      <ColumnFilterTags table={table} />
    </ColumnFilterButtonsProvider>
  );
};

export const Default: Story = {
  render: () => <DefaultStory />,
};

export const WithDownload: Story = {
  render: () => <DefaultStory download={DOWNLOAD} />,
};

export const WithTags: Story = {
  render: () => <WithTagsStory />,
};
