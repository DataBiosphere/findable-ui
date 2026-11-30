import { RowData } from "@tanstack/react-table";
import { Fragment, JSX } from "react";
import { CriterionChip } from "../../../../../../../contracts/cc/CriterionChip/criterionChip";
import { updater } from "../../../../../components/TableFeatures/ColumnFilter/utils";
import { ColumnFilterTagProps } from "./types";

/**
 * Column filter tags, one `CriterionChip` per value in the column's filter value; clicking or deleting a chip removes
 * its value from the filter.
 * @param props - Component props.
 * @param props.className - Class name applied to each chip.
 * @param props.column - TanStack column, which must have a filter value.
 * @returns The column filter tags.
 */
export const ColumnFilterTag = <T extends RowData>({
  className,
  column,
}: ColumnFilterTagProps<T>): JSX.Element => {
  const filterValue = column.getFilterValue() as unknown[];
  return (
    <Fragment>
      {filterValue.map((value) => (
        <CriterionChip
          key={String(value)}
          className={className}
          label={String(value)}
          onClick={() => column.setFilterValue(updater(value))}
          onDelete={() => column.setFilterValue(updater(value))}
        />
      ))}
    </Fragment>
  );
};
