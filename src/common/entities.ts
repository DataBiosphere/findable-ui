import { RowData, TableOptions } from "@tanstack/react-table";
import type {
  SELECTED_VALUE_STATE,
  SelectedValueState,
} from "./categories/views/select/types";
import { Chart } from "./chart/types";

/**
 * Model of a value of a metadata class.
 */
export interface Attribute {
  // Prefix to fragment mapping, e.g. cxg: "batch_condition", or, general tags e.g. tier: "Tier 1" and bionetwork: ["gut"]
  annotations?: Record<string, string | string[] | undefined>; // 'undefined' allows for mix of keys across attributes e.g. tier, or tier and cxg, or cxg
  classKey?: string; // Programmatic class name or key (e.g. cell, sample) the attribute belongs to.
  description: string;
  example?: string; // Free text example of attribute
  examples?: string[]; // Examples of attribute, one per item; use instead of `example`
  multivalued: boolean; // True if attribute can have multiple values
  name: string; // Programmatic slot name or key (e.g. batch_condition, biosamples.anatomical_site)
  range: string; // Type of attribute value e.g. "string"
  rationale?: string; // Free text rationale for attribute
  required: RequirementLevel;
  title: string; // Display name
  values?: string; // Free text description of attribute values
}

/**
 * Filterable metadata keys.
 */
export type CategoryKey = string;

/**
 * Clear all filters key.
 */
export const CLEAR_ALL = "CLEAR_ALL" as const;

/**
 * Clear all filters type.
 */
export type ClearAll = typeof CLEAR_ALL;

/**
 * View model of category tag.
 */
export interface CategoryTag {
  label: string;
  onRemove: () => void;
  selectedState?: typeof SELECTED_VALUE_STATE.NOT_APPLIED; // Set on a value that a fixed filter replaces.
  tooltip?: string; // Says why the value isn't applied; set with a not applied mark.
}

/**
 * Model of a metadata class, to be specified manually or built from LinkML schema.
 */
export interface Class<T extends RowData = Attribute> {
  attributes: T[];
  description: string;
  name: string; // Programmatic name or key (e.g. cell, sample)
  title: string; // Display name
}

/**
 * Category values to be used as keys. For example, "Homo sapiens" or "10X 3' v2 sequencing".
 */
export type CategoryValueKey = unknown;

/**
 * Key value pair where the key is an identifier for a schema and the value is
 * a URL to the schema definition.
 */
export type DataDictionaryPrefix = Record<string, string>;

/**
 * Model of a metadata dictionary containing a set of classes and their definitions.
 */
export interface DataDictionary<T extends RowData = Attribute> {
  annotations?: {
    [key in keyof DataDictionaryPrefix]: string; // Prefix to title e.g. "cxg": "CELLxGENE"
  };
  classes: Class<T>[];
  description?: string; // Free text description of data dictionary
  name: string; // Programmatic name or key (e.g. tier1, hca)
  prefixes?: DataDictionaryPrefix;
  title: string; // Display name
}

/**
 * Configuration of data dictionary; contains schema definition (that is, the actual data
 * dictionary) as well as column def for displaying the data dictionary.
 */
export interface DataDictionaryConfig<T extends RowData = Attribute> {
  dataDictionary: DataDictionary<T>;
  download?: DataDictionaryDownload; // Download link shown in the filters; no button without it
  path: string; // Used as a key to find the dictionary to display
  tableOptions: Omit<TableOptions<T>, "data" | "getCoreRowModel">;
}

/**
 * Label and description values from a data dictionary that are added to a site
 * config value.
 */
export interface DataDictionaryAnnotation {
  description: string;
  label: string;
}

/**
 * Download link for a data dictionary: a file the user downloads from the data dictionary filters.
 */
export interface DataDictionaryDownload {
  href: string; // URL of the file to download, used as-is (include any base path) e.g. "/downloads/hca-tier-1-metadata.xlsx"
  label: string; // Button label, and the tooltip and accessible name of the icon button below 820px e.g. "Download"
}

/**
 * Set of selected category values.
 */
export type Filters = SelectedFilter[];

/**
 * Tag of a fixed filter value: the list is always limited to it, so the tag can't be removed.
 */
export interface FixedCategoryTag {
  label: string;
  selectedState: typeof SELECTED_VALUE_STATE.FIXED;
}

/**
 * Generic pagination model used by both static and dynamic lists.
 */
export interface Pagination {
  canNextPage: boolean;
  canPreviousPage: boolean;
  currentPage: number;
  nextPage: () => void;
  previousPage: () => void;
  resetPage: () => void;
}

/**
 * Possible pagination direction values.
 */
export type PaginationDirectionType = "next" | "prev";

/**
 * Requirement level for an attribute.
 */
export const REQUIREMENT_LEVEL = {
  STRONGLY_RECOMMENDED: "strongly recommended",
} as const;

/**
 * Requirement level type.
 */
export type RequirementLevel =
  boolean | (typeof REQUIREMENT_LEVEL)[keyof typeof REQUIREMENT_LEVEL];

/**
 * Internal filter model of a multiselect category (e.g. library construction approach).
 */
export interface SelectCategory {
  key: CategoryKey;
  label: string;
  values: SelectCategoryValue[];
}

/**
 * Internal filter model of a multiselect category value (e.g. "10x 3' v1").
 */
export interface SelectCategoryValue {
  count: number;
  key: CategoryValueKey;
  label: string; // Allows for displaying null values as "Unspecified"
  selected: boolean;
}

/**
 * View model of category value, selected state and count for single or multiselect categories.
 */
export interface SelectCategoryValueView {
  count: number;
  fixedLabels?: string[]; // Set on an excluded or not applied value: the labels of its category's fixed values.
  key: CategoryValueKey;
  label: string;
  selected: boolean;
  selectedState?: SelectedValueState; // Set only on a value of a category with a fixed filter.
}

/**
 * View model of category, for multiselect categories.
 */
export interface SelectCategoryView {
  annotation?: DataDictionaryAnnotation;
  chart?: Chart;
  isDisabled?: boolean;
  key: CategoryKey;
  label: string;
  values: SelectCategoryValueView[];
}

/**
 * Model of selected category values in a category.
 */
export interface SelectedFilter {
  categoryKey: CategoryKey;
  value: SelectedFilterValue;
}

/**
 * Possible types of selected category values.
 */
export type SelectedFilterValue = CategoryValueKey[];
