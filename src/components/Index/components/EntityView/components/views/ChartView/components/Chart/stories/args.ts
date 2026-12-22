import { ComponentProps } from "react";
import { SELECTED_VALUE_STATE } from "../../../../../../../../../../common/categories/views/select/types";
import { Chart } from "../chart";

export const CHART_ARGS: ComponentProps<typeof Chart> = {
  selectCategoryValueViews: [
    {
      count: 248890,
      key: "female",
      label: "female",
      selected: false,
    },
    {
      count: 204935,
      key: "male",
      label: "male",
      selected: false,
    },
    {
      count: 78715,
      key: "unknown",
      label: "unknown",
      selected: false,
    },
    {
      count: 1561,
      key: null,
      label: "Unspecified",
      selected: false,
    },
    {
      count: 240,
      key: "mixed",
      label: "mixed",
      selected: false,
    },
  ],
  width: 800,
};

export const SELECT_CHART_ARGS: ComponentProps<typeof Chart> = {
  selectCategoryValueViews: [
    {
      count: 248890,
      key: "female",
      label: "female",
      selected: false,
    },
    {
      count: 204935,
      key: "male",
      label: "male",
      selected: true,
    },
    {
      count: 78715,
      key: "unknown",
      label: "unknown",
      selected: false,
    },
    {
      count: 1561,
      key: null,
      label: "Unspecified",
      selected: true,
    },
    {
      count: 240,
      key: "mixed",
      label: "mixed",
      selected: false,
    },
  ],
  width: 800,
};

export const NOT_APPLIED_CHART_ARGS: ComponentProps<typeof Chart> = {
  selectCategoryValueViews: [
    {
      count: 3,
      key: "true",
      label: "Granted",
      selected: true,
      selectedState: SELECTED_VALUE_STATE.FIXED,
    },
    {
      count: 3,
      key: "false",
      label: "Required",
      selected: true,
      selectedState: SELECTED_VALUE_STATE.NOT_APPLIED,
    },
  ],
  width: 800,
};
