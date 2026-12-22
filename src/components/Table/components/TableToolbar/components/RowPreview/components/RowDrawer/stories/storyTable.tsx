import {
  Button,
  Table as MTable,
  Stack,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  TextField,
  Typography,
} from "@mui/material";
import { flexRender } from "@tanstack/react-table";
import type { JSX } from "react";
import { RowDrawer } from "../rowDrawer";
import { useStoryTable } from "./hook";
import type { StoryTableProps } from "./types";
import { searchRows } from "./utils";

/**
 * Story table: a search field, a table whose rows preview on click, and a drawer showing the previewed row.
 * @param props - Component props.
 * @param props.pages - Pages of rows; with more than one, a "Next page" button shows the next one.
 * @returns The story table.
 */
export const StoryTable = ({ pages }: StoryTableProps): JSX.Element => {
  const { onNextPage, table } = useStoryTable(pages);
  const previewRow = table.getRowPreviewRow();
  return (
    <Stack sx={{ gap: 4 }}>
      <Stack direction="row" sx={{ alignItems: "center", gap: 2 }}>
        <TextField
          label="Search"
          onChange={(event) => searchRows(table, event.target.value)}
          size="small"
        />
        {pages.length > 1 && (
          <Button onClick={onNextPage} variant="outlined">
            Next page
          </Button>
        )}
      </Stack>
      <MTable>
        <TableHead>
          {table.getHeaderGroups().map((headerGroup) => (
            <TableRow key={headerGroup.id}>
              {headerGroup.headers.map((header) => (
                <TableCell key={header.id}>
                  {flexRender(
                    header.column.columnDef.header,
                    header.getContext(),
                  )}
                </TableCell>
              ))}
            </TableRow>
          ))}
        </TableHead>
        <TableBody>
          {table.getRowModel().rows.map((row) => (
            <TableRow
              hover
              key={row.id}
              onClick={() => row.togglePreview()}
              selected={row.getIsPreview()}
              sx={{ cursor: "pointer" }}
            >
              {row.getVisibleCells().map((cell) => (
                <TableCell key={cell.id}>
                  {flexRender(cell.column.columnDef.cell, cell.getContext())}
                </TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </MTable>
      <RowDrawer
        tableInstance={table}
        title={previewRow?.original.accession ?? ""}
      >
        <Typography>{previewRow?.original.organism}</Typography>
        <Typography>{previewRow?.original.level}</Typography>
      </RowDrawer>
    </Stack>
  );
};
