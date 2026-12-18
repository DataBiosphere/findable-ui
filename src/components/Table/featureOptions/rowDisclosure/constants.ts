import type { RowData } from "@tanstack/react-table";
import type { RowDisclosureOptions } from "../../features/RowDisclosure/types";

/**
 * Row disclosure options of an entity list table: row disclosure is on, with any number of rows disclosed, and each
 * row's details decide whether it can be disclosed, unless the entity sets otherwise. Set here so that an entity that
 * leaves them out doesn't keep the previous entity's values: TanStack keeps an option that a later render leaves out.
 */
export const ROW_DISCLOSURE_OPTIONS: Pick<
  RowDisclosureOptions<RowData>,
  "enableMultiRowDisclosure" | "enableRowDisclosure" | "getRowCanDisclose"
> = {
  enableMultiRowDisclosure: true,
  enableRowDisclosure: true,
  getRowCanDisclose: undefined,
};
