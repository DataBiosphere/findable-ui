import { CoreOptions, getCoreRowModel, RowData } from "@tanstack/react-table";
import { ROW_DISCLOSURE } from "../../../../../Table/features/RowDisclosure/constants";
import { ROW_POSITION } from "../../../../../Table/features/RowPosition/constants";
import { ROW_PREVIEW } from "../../../../../Table/features/RowPreview/constants";
import { TABLE_DOWNLOAD } from "../../../../../Table/features/TableDownload/constants";

export const CORE_OPTIONS: Pick<
  CoreOptions<RowData>,
  "_features" | "getCoreRowModel"
> = {
  _features: [ROW_DISCLOSURE, ROW_POSITION, ROW_PREVIEW, TABLE_DOWNLOAD],
  getCoreRowModel: getCoreRowModel(),
};
