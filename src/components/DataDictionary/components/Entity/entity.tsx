import { Grid } from "@mui/material";
import { RowData } from "@tanstack/react-table";
import { JSX } from "react";
import { Attribute } from "../../../../common/entities";
import { TYPOGRAPHY_PROPS } from "../../../../styles/common/mui/typography";
import { AnchorLink } from "../../../common/AnchorLink/anchorLink";
import { Table } from "../Table/table";
import { GRID_PROPS, GRID_SX } from "./constants";
import { StyledDescription, StyledTypography } from "./entity.styles";
import { EntityProps } from "./types";
import { getClassMeta } from "./utils";

/**
 * Data dictionary entity: the class title with an anchor link, its description when it has one, and a table of its attributes.
 * The class is looked up by the row's class key in the table's class metadata.
 * @param props - Component props.
 * @param props.row - TanStack grouped row for the class.
 * @param props.table - TanStack table instance.
 * @returns The entity, or null when the class is not found in the table's class metadata.
 */
export const Entity = <T extends RowData = Attribute>({
  row,
  table,
}: EntityProps<T>): JSX.Element | null => {
  // Get class key from row.
  const classKey = row.getValue<string>("classKey");

  // Get class metadata from table options.
  const cls = getClassMeta<T>(classKey, table);

  // Class not found in table meta - return null.
  if (!cls) return null;

  return (
    <Grid {...GRID_PROPS} sx={{ ...GRID_SX, rowGap: 4 }}>
      {/* Class title and description */}
      <Grid {...GRID_PROPS} sx={{ ...GRID_SX, rowGap: 1 }}>
        <StyledTypography
          component="h3"
          id={classKey}
          variant={TYPOGRAPHY_PROPS.VARIANT.HEADING_SMALL}
        >
          {cls.title} <AnchorLink anchorLink={classKey} label={cls.title} />
        </StyledTypography>
        {cls.description && (
          <StyledDescription
            color={TYPOGRAPHY_PROPS.COLOR.INK_LIGHT}
            component="div"
            variant={TYPOGRAPHY_PROPS.VARIANT.BODY_400_2_LINES}
          >
            {cls.description}
          </StyledDescription>
        )}
      </Grid>
      {/* Class attributes table */}
      <Table row={row} table={table} />
    </Grid>
  );
};
