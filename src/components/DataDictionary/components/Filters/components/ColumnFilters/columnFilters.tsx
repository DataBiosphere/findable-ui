import { ButtonGroup, Theme, useMediaQuery } from "@mui/material";
import { RowData } from "@tanstack/react-table";
import { ComponentProps, JSX, useContext } from "react";
import { Attribute } from "../../../../../../common/entities";
import { bpDown820 } from "../../../../../../styles/common/mixins/breakpoints";
import { BUTTON_PROPS } from "../../../../../../styles/common/mui/button";
import { BUTTON_GROUP_PROPS } from "../../../../../common/ButtonGroup/constants";
import { ColumnFiltersAdapter } from "../../../../../Filter/components/adapters/tanstack/ColumnFiltersAdapter/columnFiltersAdapter";
import { Button } from "../../../../../Filter/components/surfaces/drawer/components/Button/button";
import { Drawer } from "../../../../../Filter/components/surfaces/drawer/Drawer/drawer";
import { ColumnFilter } from "../../../../../Table/components/TableFeatures/ColumnFilter/columnFilter";
import { ColumnFilterButtonsContext } from "../../context";
import { ColumnFiltersProps } from "./types";
import { getButtonRef } from "./utils";

/**
 * Data dictionary column filters: a button group with a filter for each filterable column, or, below 820px, a drawer of the column filters.
 * Inside a `ColumnFilterButtonsProvider`, each column's filter button is stored in the provider's map, so its tags can return focus to it.
 * @param props - Component props.
 * @param props.table - TanStack table instance.
 * @returns The column filters, or null when column filters are not enabled on the table.
 */
export const ColumnFilters = <T extends RowData = Attribute>({
  table,
}: ColumnFiltersProps<T>): JSX.Element | null => {
  const columns = table.getAllColumns();
  const columnFilters = columns.filter((column) => column.getCanFilter());
  const enableColumnFilters = table.options.enableColumnFilters;
  const isDrawer = useMediaQuery((theme: Theme) => bpDown820({ theme }));
  const buttons = useContext(ColumnFilterButtonsContext);

  if (!enableColumnFilters) return null;

  if (isDrawer)
    return (
      <ColumnFiltersAdapter
        table={table}
        renderSurface={(props) => <Drawer Button={renderButton} {...props} />}
      />
    );

  return (
    <ButtonGroup {...BUTTON_GROUP_PROPS.SECONDARY_OUTLINED}>
      {columnFilters.map((column) => (
        <ColumnFilter
          key={column.id}
          column={column}
          ref={getButtonRef(buttons, column.id)}
        />
      ))}
    </ButtonGroup>
  );
};

/**
 * Renders the drawer's open button with the specified size.
 * @param props - Button props.
 * @returns Button.
 */
function renderButton(props: ComponentProps<typeof Button>): JSX.Element {
  return <Button size={BUTTON_PROPS.SIZE.LARGE} {...props} />;
}
