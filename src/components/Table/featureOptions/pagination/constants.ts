import { PaginationOptions } from "@tanstack/react-table";

/**
 * Pagination options of an entity list table: pagination is manual, so the table shows the rows it's given.
 */
export const PAGINATION_OPTIONS: Pick<PaginationOptions, "manualPagination"> = {
  manualPagination: true,
};
