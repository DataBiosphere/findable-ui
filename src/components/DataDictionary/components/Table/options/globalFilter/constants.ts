import {
  FilterFnOption,
  GlobalFilterOptions,
  RowData,
} from "@tanstack/react-table";
import { FILTER_FN } from "../../../../../Table/columnDef/columnFilters/constants";

export const GLOBAL_FILTER_OPTIONS: Pick<
  GlobalFilterOptions<RowData>,
  "enableGlobalFilter" | "getColumnCanGlobalFilter" | "globalFilterFn"
> = {
  enableGlobalFilter: true,
  getColumnCanGlobalFilter: () => true,
  globalFilterFn: FILTER_FN.FUZZY as FilterFnOption<RowData>,
};
