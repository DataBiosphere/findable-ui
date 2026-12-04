import { Button, Theme, useMediaQuery } from "@mui/material";
import { RowData } from "@tanstack/react-table";
import { JSX, useContext } from "react";
import { Attribute } from "../../../../../../common/entities";
import { useFocusAfterRemoval } from "../../../../../../hooks/useFocusAfterRemoval/hook";
import { bpDown820 } from "../../../../../../styles/common/mixins/breakpoints";
import { BUTTON_PROPS } from "../../../../../../styles/common/mui/button";
import { ColumnFilterTag } from "../../../../../Table/components/TableFeatures/ColumnFilter/components/ColumnFilterTag/columnFilterTag";
import { ColumnFilterButtonsContext } from "../../context";
import { StyledGrid } from "./columnFilterTags.styles";
import { GRID_PROPS } from "./constants";
import { ColumnFilterTagsProps } from "./types";
import { getClearAllHandler, getTagRemovingHandler } from "./utils";

/**
 * Tags for the filtered columns' filter values, one chip per value that removes the value from its filter, followed by a "Clear all" button that resets the column filters to an empty state.
 * When a focused chip is removed, focus moves to the chip that takes its place, or the previous chip when it was last. Inside a `ColumnFilterButtonsProvider`, focus moves to the column's filter button once no chip is left, and "Clear all" moves it to the first filterable column's button.
 * @param props - Component props.
 * @param props.className - Class name applied to the tags grid.
 * @param props.table - TanStack table instance.
 * @returns The column filter tags, or null when no column is filtered or below 820px.
 */
export const ColumnFilterTags = <T extends RowData = Attribute>({
  className,
  table,
}: ColumnFilterTagsProps<T>): JSX.Element | null => {
  const columns = table
    .getAllColumns()
    .filter((column) => column.getIsFiltered());
  const isDrawer = useMediaQuery((theme: Theme) => bpDown820({ theme }));
  const buttons = useContext(ColumnFilterButtonsContext);
  // Called before the early returns, so it is still mounted to move focus once the last chip is gone.
  const { containerRef, onRemoving } = useFocusAfterRemoval<HTMLDivElement>();

  if (columns.length === 0) return null;

  if (isDrawer) return null;

  return (
    <StyledGrid className={className} ref={containerRef} {...GRID_PROPS}>
      {columns.map((column) => (
        <ColumnFilterTag
          key={column.id}
          column={column}
          onRemoving={getTagRemovingHandler(buttons, column.id, onRemoving)}
        />
      ))}
      <Button
        onClick={getClearAllHandler(table, buttons, onRemoving)}
        variant={BUTTON_PROPS.VARIANT.TEXT}
      >
        Clear all
      </Button>
    </StyledGrid>
  );
};
