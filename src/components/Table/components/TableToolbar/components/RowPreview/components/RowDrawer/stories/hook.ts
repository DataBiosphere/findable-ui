import {
  getCoreRowModel,
  getFilteredRowModel,
  useReactTable,
} from "@tanstack/react-table";
import { useState } from "react";
import { closeRowPreview } from "../../../../../../../../../providers/exploreState/utils";
import { ROW_PREVIEW } from "../../../../../../../features/RowPreview/constants";
import { useRowPreviewRow } from "../../../../../../../hooks/UseRowPreviewRow/hook";
import { COLUMNS } from "./constants";
import type { Row, StoryTableModel } from "./types";

/**
 * Story helper building a searchable TanStack table with the row preview feature, showing one page of rows at a time.
 * @param pages - Pages of rows.
 * @returns The table, its previewed row, and an action that shows the next page and closes the row preview.
 */
export function useStoryTable(pages: Row[][]): StoryTableModel {
  const [pageIndex, setPageIndex] = useState(0);
  const table = useReactTable<Row>({
    _features: [ROW_PREVIEW],
    columns: COLUMNS,
    data: pages[pageIndex],
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
  });
  const onNextPage = (): void => {
    setPageIndex((pageIndex + 1) % pages.length);
    table.setRowPreview(closeRowPreview);
  };
  return { onNextPage, previewRow: useRowPreviewRow(table), table };
}
