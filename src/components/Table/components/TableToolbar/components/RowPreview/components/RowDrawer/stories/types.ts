import type { Table } from "@tanstack/react-table";

/**
 * Story table row: a genome assembly.
 */
export interface Row {
  accession: string;
  level: string;
  organism: string;
}

/**
 * The story table and its "Next page" action.
 */
export interface StoryTableModel {
  onNextPage: () => void;
  table: Table<Row>;
}

/**
 * Props for the story table: its pages of rows. With more than one page, the story shows a "Next page" button.
 */
export interface StoryTableProps {
  pages: Row[][];
}
