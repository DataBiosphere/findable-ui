import { Button } from "@mui/material";
import { RowData } from "@tanstack/react-table";
import { JSX } from "react";
import { DownloadIcon } from "../../../../../contracts/cc/icons/DownloadIcon/downloadIcon";
import { BUTTON_PRESETS } from "../../../../../contracts/mui/Button/presets";
import { mergeClassNames } from "../../../../../utils/className";
import { TABLE_DOWNLOAD_CLASS_NAME } from "./constants";
import { TableDownloadProps } from "./types";

/**
 * "Download TSV" button that downloads the table's data. Shows at every width; it carries `TABLE_DOWNLOAD_CLASS_NAME`,
 * so an app can target it to hide it.
 * @param props - Component props.
 * @param props.className - Class name applied to the button, alongside `TABLE_DOWNLOAD_CLASS_NAME`.
 * @param props.table - TanStack table instance.
 * @returns The download button, or null when the table's download is not enabled.
 */
export const TableDownload = <T extends RowData>({
  className,
  table,
}: TableDownloadProps<T>): JSX.Element | null => {
  if (!table.options.enableTableDownload) return null;
  return (
    <Button
      {...BUTTON_PRESETS.SECONDARY_OUTLINED}
      className={mergeClassNames(TABLE_DOWNLOAD_CLASS_NAME, className)}
      onClick={() => table.downloadData()}
      startIcon={<DownloadIcon />}
    >
      Download TSV
    </Button>
  );
};
