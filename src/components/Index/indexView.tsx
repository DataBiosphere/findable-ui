import { Global } from "@emotion/react";
import { Grid } from "@mui/material";
import { JSX } from "react";
import { PROPERTY } from "../../hooks/useHtmlStyle/constants";
import { useLayoutHeight } from "../Layout/hooks/UseLayoutHeight/hook";
import { ActionButton } from "./components/EntityView/components/controls/ActionButton/actionButton";
import { ExportButton } from "./components/EntityView/components/controls/ExportButton/exportButton";
import { FilterButton } from "./components/EntityView/components/controls/FilterButton/filterButton";
import { VIEW_MODE } from "./components/EntityView/components/controls/ViewToggle/hooks/UseViewToggle/types";
import { Summary } from "./components/EntityView/components/layout/Summary/summary";
import { Title } from "./components/EntityView/components/layout/Title/title";
import { Tabs } from "./components/EntityView/components/navigation/Tabs/tabs";
import { EntityListSlot } from "./components/EntityView/components/slots/EntityListSlot/entityListSlot";
import { EntityViewSlot } from "./components/EntityView/components/slots/EntityViewSlot/entityViewSlot";
import { LazyChartView } from "./components/EntityView/components/views/ChartView/lazyChartView";
import { TableView } from "./components/EntityView/components/views/TableView/tableView";
import { useEntityView } from "./components/EntityView/context/hook";
import {
  indexScrollPadding,
  StyledFluidPaper,
  StyledGridEntityLayout,
  StyledGridEntityList,
  StyledGridEntityView,
} from "./indexView.styles";
import { IndexProps } from "./types";

/**
 * Entity list view: the title, tabs, summary and controls above the entity list, shown as a table or, in the graph view mode, the lazily loaded chart view.
 * Reads the view mode from the entity view context.
 * @param props - Component props.
 * @param props.categoryFilters - Category filters, charted in the graph view.
 * @param props.className - Class name applied to the view.
 * @param props.entityListType - Entity list type.
 * @param props.entityName - Entity name, used in the chart titles.
 * @param props.loading - Whether the entity list is loading.
 * @param props.table - The entity list's TanStack table, built for the current entity.
 * @returns The entity list view.
 */
export const Index = ({
  categoryFilters,
  className,
  entityListType,
  entityName,
  loading,
  table,
}: IndexProps): JSX.Element => {
  const { viewMode } = useEntityView();
  // The column head pins below the tabs row, so its height is measured.
  const { ref: entityLayoutRef } = useLayoutHeight<HTMLDivElement>(
    PROPERTY.ENTITY_LAYOUT_HEIGHT,
  );
  return (
    <StyledGridEntityView className={className}>
      <Global styles={indexScrollPadding} />
      {/* Entity view alerts or other */}
      <EntityViewSlot />
      {/* Entity layout */}
      <StyledGridEntityLayout container ref={entityLayoutRef}>
        <Title />
        <Tabs />
        <Grid container offset="auto">
          <Summary />
          <Grid container sx={{ gap: 2 }}>
            <ActionButton />
            <ExportButton />
            <FilterButton />
          </Grid>
        </Grid>
      </StyledGridEntityLayout>
      {/* Entity */}
      <StyledGridEntityList container>
        {/* Entity alerts or other */}
        <EntityListSlot />
        {/* Entity table or graph */}
        <StyledFluidPaper elevation={0}>
          {viewMode === VIEW_MODE.TABLE ? (
            <TableView
              entityListType={entityListType}
              loading={loading}
              table={table}
            />
          ) : (
            <LazyChartView
              categoryFilters={categoryFilters}
              entityName={entityName}
              loading={loading}
            />
          )}
        </StyledFluidPaper>
      </StyledGridEntityList>
    </StyledGridEntityView>
  );
};
