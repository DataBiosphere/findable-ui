import { Grid } from "@mui/material";
import { RowData, Table } from "@tanstack/react-table";
import { Fragment, JSX } from "react";
import { ListViewConfig } from "../../../../config/entities";
import { useExploreState } from "../../../../hooks/useExploreState";
import { ViewToggle } from "../../../Index/components/EntityView/components/controls/ViewToggle/viewToggle";
import { isAnyRowSelected } from "../../common/utils";
import { PaginationSummary } from "../PaginationSummary/paginationSummary";
import { TableDownload } from "../TableFeatures/TableDownload/tableDownload";
import { ColumnGrouping } from "./components/ColumnGrouping/columnGrouping";
import { ColumnVisibility } from "./components/ColumnVisibility/columnVisibility";
import { ColumnVisibilityPresets } from "./components/ColumnVisibilityPresets/columnVisibilityPresets";
import { RowPreview } from "./components/RowPreview/rowPreview";
import { RowSelection } from "./components/RowSelection/rowSelection";
import { GRID_PROPS, GRID_SX } from "./constants";
import { StyledToolbar } from "./tableToolbar.styles";

/**
 * Props for the TableToolbar component.
 */
export interface TableToolbarProps<T extends RowData> {
  listView?: ListViewConfig;
  tableInstance: Table<T>;
}

/**
 * Table toolbar. On one side, the view toggle with the row selection actions when any row on the current page is selected, or otherwise the explore state's pagination summary.
 * On the other, the download, grouping, column visibility preset and column visibility controls. The row preview renders after the toolbar.
 * @param props - Component props.
 * @param props.listView - List view config, providing the row preview and row selection views.
 * @param props.tableInstance - TanStack table instance.
 * @returns The table toolbar and row preview.
 */
export const TableToolbar = <T extends RowData>({
  listView,
  tableInstance,
}: TableToolbarProps<T>): JSX.Element => {
  const { exploreState } = useExploreState();
  const { paginationState } = exploreState;
  const { currentPage, pages, pageSize, rows } = paginationState;
  const { getSelectedRowModel } = tableInstance;
  const { rowPreviewView } = listView || {};
  return (
    <Fragment>
      <StyledToolbar>
        <Grid {...GRID_PROPS} sx={{ ...GRID_SX, gap: 6 }}>
          <ViewToggle />
          {isAnyRowSelected(tableInstance) ? (
            <RowSelection
              rows={getSelectedRowModel().rows}
              rowSelectionView={listView?.rowSelectionView}
            />
          ) : (
            <PaginationSummary
              firstResult={(currentPage - 1) * pageSize + 1}
              lastResult={currentPage === pages ? rows : pageSize * currentPage}
              totalResult={rows}
            />
          )}
        </Grid>
        <Grid {...GRID_PROPS} sx={GRID_SX}>
          <TableDownload table={tableInstance} />
          <ColumnGrouping tableInstance={tableInstance} />
          <ColumnVisibilityPresets tableInstance={tableInstance} />
          <ColumnVisibility tableInstance={tableInstance} />
        </Grid>
      </StyledToolbar>
      <RowPreview
        rowPreviewView={rowPreviewView}
        tableInstance={tableInstance}
      />
    </Fragment>
  );
};
