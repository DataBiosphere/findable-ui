import { RowData } from "@tanstack/react-table";
import { Fragment, JSX } from "react";
import { CriterionChip } from "../../../../../../../contracts/cc/CriterionChip/criterionChip";
import { ColumnFilterTagProps } from "./types";
import { getRemoveHandler } from "./utils";

/**
 * Column filter tags, one `CriterionChip` per value in the column's filter value; clicking or deleting a chip removes
 * its value from the filter, invoking onRemoving first.
 * @param props - Component props.
 * @param props.className - Class name applied to each chip.
 * @param props.column - TanStack column, which must have a filter value.
 * @param props.onRemoving - Function invoked just before a chip's value is removed from the filter.
 * @returns The column filter tags.
 */
export const ColumnFilterTag = <T extends RowData>({
  className,
  column,
  onRemoving,
}: ColumnFilterTagProps<T>): JSX.Element => {
  const filterValue = column.getFilterValue() as unknown[];
  return (
    <Fragment>
      {filterValue.map((value) => {
        const onRemove = getRemoveHandler(column, value, onRemoving);
        return (
          <CriterionChip
            key={String(value)}
            className={className}
            label={String(value)}
            onClick={onRemove}
            onDelete={onRemove}
          />
        );
      })}
    </Fragment>
  );
};
