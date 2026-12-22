import type {
  CategoryTag,
  FixedCategoryTag,
} from "../../../../common/entities";

/**
 * Props for the FilterTag component: a removable tag, or a fixed tag with no remove action.
 */
export type FilterTagProps = CategoryTag | FixedCategoryTag;
