import type { Table, Row as TableRow } from "@tanstack/react-table";

/**
 * Story table row: a genome assembly.
 */
export interface Row {
  accession: string;
  level: string;
  organism: string;
}

/**
 * The story table, its previewed row, and its "Next page" action.
 */
export interface StoryTableModel {
  onNextPage: () => void;
  previewRow: TableRow<Row> | undefined;
  table: Table<Row>;
}

/**
 * Props for the story table: its pages of rows. With more than one page, the story shows a "Next page" button.
 */
export interface StoryTableProps {
  pages: Row[][];
}
