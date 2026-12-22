import { fn } from "storybook/test";
import { SELECTED_VALUE_STATE } from "../../../../../common/categories/views/select/types";
import type {
  CategoryTag,
  FixedCategoryTag,
} from "../../../../../common/entities";
import { LOREM_IPSUM } from "../../../../../storybook/loremIpsum";

export const DEFAULT_ARGS: CategoryTag = {
  label: "male",
  onRemove: fn(),
};

export const FIXED_ARGS: FixedCategoryTag = {
  label: "Granted",
  selectedState: SELECTED_VALUE_STATE.FIXED,
};

export const NOT_APPLIED_ARGS: CategoryTag = {
  label: "Required",
  onRemove: fn(),
  selectedState: SELECTED_VALUE_STATE.NOT_APPLIED,
  tooltip: "Required isn't applied: this list only shows Granted.",
};

export const WITH_ELLIPSIS_ARGS: CategoryTag = {
  label: LOREM_IPSUM.LONG,
  onRemove: fn(),
};

export const WITH_RANGE_ARGS: CategoryTag = {
  label: "10 - 34",
  onRemove: fn(),
};
