import * as Plot from "@observablehq/plot";
import { PlotOptions } from "@observablehq/plot";
import { getDisplayCount } from "../../../../../../../../../../common/categories/views/select/utils";
import { SelectCategoryValueView } from "../../../../../../../../../../common/entities";
import { PALETTE } from "../../../../../../../../../../styles/common/constants/palette";
import { formatCountSize } from "../../../../../../../../../../utils/formatCountSize";
import { BAR_STATUS, DATA_FIELD, MARGIN_LEFT, TEXT_PADDING } from "./constants";
import {
  getBarStatus,
  getCategoryValueText,
  getCategoryValueTextFill,
  getColorRangeValue,
  getCountText,
  getCountTextFill,
  getPlotHeight,
  getTicks,
  getXDomain,
  getYPaddingInner,
  getYPaddingOuter,
  isAnyValueSelected,
  renderText,
} from "./utils";

/**
 * Returns the Observable Plot options for a horizontal bar chart of the category values, in the given order.
 * Each bar is labelled with its category value (suffixed "(selected)" when selected, or "(not applied)" when a fixed filter replaces it) and its count and percentage of the total, where a value the fixed filter keeps out or replaces counts as zero (`getDisplayCount`); when any value is selected, the selected bars are highlighted, not applied bars are grey, and the others muted.
 * @param selectCategoryValueViews - Category values to plot.
 * @param totalCount - Total count, used for the percentages.
 * @param width - Plot width.
 * @returns The plot options.
 */
export function getPlotOptions(
  selectCategoryValueViews: SelectCategoryValueView[],
  totalCount: number,
  width: number,
): PlotOptions {
  const isCategorySelected = isAnyValueSelected(selectCategoryValueViews);
  return {
    color: {
      domain: [
        BAR_STATUS.UNSELECTED,
        BAR_STATUS.SELECTED,
        BAR_STATUS.NOT_APPLIED,
      ],
      legend: false,
      range: [
        getColorRangeValue(isCategorySelected),
        PALETTE.PRIMARY_MAIN,
        PALETTE.SMOKE_DARK, // The not applied filter chip's grey.
      ],
    },
    height: getPlotHeight(selectCategoryValueViews.length),
    margin: 0,
    marginBottom: 32,
    marginLeft: MARGIN_LEFT,
    marks: [
      Plot.axisX({
        className: "x-axis",
        tickFormat: formatCountSize,
        tickPadding: 8,
        tickSize: 0,
        ticks: getTicks(selectCategoryValueViews),
      }),
      Plot.gridX({
        stroke: PALETTE.SMOKE_MAIN,
        strokeOpacity: 1,
        ticks: getTicks(selectCategoryValueViews),
      }),
      Plot.barX(selectCategoryValueViews, {
        className: "x-bar",
        fill: getBarStatus,
        rx1: 0,
        rx2: 4,
        x: getDisplayCount,
        y: DATA_FIELD.LABEL,
      }),
      Plot.text(selectCategoryValueViews, {
        className: "text-category-label",
        dx: -TEXT_PADDING,
        dy: -2,
        fill: (d) => getCategoryValueTextFill(d, isCategorySelected),
        lineHeight: 0.8125,
        lineWidth: (MARGIN_LEFT - TEXT_PADDING) / 13, // "em" unit; font-size is 13px.
        text: getCategoryValueText,
        textAnchor: "end",
        textOverflow: "ellipsis",
        title: getCategoryValueText,
        x: 0,
        y: DATA_FIELD.LABEL,
      }),
      Plot.text(selectCategoryValueViews, {
        className: "text-count",
        dx: -TEXT_PADDING,
        dy: -2,
        fill: (d) => getCountTextFill(d, isCategorySelected),
        fontWeight: 500,
        lineHeight: 0.8125,
        render: renderText,
        text: (d) => getCountText(d, totalCount),
        textAnchor: "end",
        x: getDisplayCount,
        y: DATA_FIELD.LABEL,
      }),
    ],
    style: {
      dominantBaseline: "middle",
      font: "inherit",
      overflow: "visible",
    },
    width,
    x: {
      domain: getXDomain(selectCategoryValueViews),
      grid: false,
      label: null,
      line: false,
    },
    y: {
      domain: selectCategoryValueViews.map((d) => d.label), // Preserve the order of the pre-sorted data.
      label: null,
      line: false,
      paddingInner: getYPaddingInner(),
      paddingOuter: getYPaddingOuter(),
      tickFormat: () => "",
      tickSize: 0,
      type: "band", // Treats number-like strings as categorical labels to prevent numeric scale warnings.
    },
  };
}
