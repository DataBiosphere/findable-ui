import {
  CategoryKey,
  Filters,
  SelectCategory,
  SelectCategoryValue,
  SelectedFilter,
} from "../../../common/entities";
import {
  PaginationIndex,
  PaginationResponse,
} from "../../../providers/exploreState";
import {
  AZUL_FILTER_OPERATOR,
  AzulPaginationResponse,
  AzulTermFacets,
  LABEL,
} from "./entities";
import { getFilterParameterValue } from "./utils";

export type ParamValue = string | boolean | null;
export type Params = Record<
  CategoryKey,
  Record<AZUL_FILTER_OPERATOR, ParamValue[]>
>;

/**
 * Transform selected categories and category values to query string format.
 * Return JSON string (for example):
 * - { file: { primarySite: { is: ["Brain"] } } }, or
 * - {} when there are no selected values.
 * @param filters - Set of selected categories and cateogry values.
 * @returns Azul-specific filter query string param.
 */
export function transformFilters(filters: Filters): string {
  // Build up filter from selected categories and category values.
  const params = filters.reduce((accum, { categoryKey, value }) => {
    // Only handling "is" operator for now.
    const operator = AZUL_FILTER_OPERATOR.IS;
    // Add the category to the filter if not already added.
    if (!accum[categoryKey]) {
      accum[categoryKey] = {
        [operator]: [],
      };
    }
    // Accumulate the category parameter values.
    accum[categoryKey][operator].push(...value.map(getFilterParameterValue));
    return accum;
  }, {} as Params);

  return JSON.stringify(params);
}

/**
 * Transforms Azul pagination into the pagination response used by the entity list.
 * @param azulPagination - Azul pagination, if any.
 * @returns Pagination response; an empty one (no pages or rows) when Azul pagination is missing.
 */
export function transformAzulPagination(
  azulPagination: AzulPaginationResponse | undefined,
): PaginationResponse {
  if (!azulPagination) {
    return {
      nextIndex: null,
      pageSize: 0,
      pages: 0,
      previousIndex: null,
      rows: 0,
    };
  }
  return {
    nextIndex: extractIndex(azulPagination.next),
    pageSize: azulPagination.size,
    pages: azulPagination.pages,
    previousIndex: extractIndex(azulPagination.previous),
    rows: azulPagination.total,
  };
}

/**
 * Returns the pagination index for an Azul pagination link: the link itself, requested exactly as given.
 * @param url - Azul's next or previous pagination link, if any.
 * @returns Pagination index, or null when there is no link.
 */
function extractIndex(url: string | undefined): PaginationIndex | null {
  return url ? { url } : null;
}

/**
 * Generalize Azul term facets model into categories and category values. A filter value matches a term when their
 * strings are equal (e.g. `true` matches the term "true"), and each filter value no term matches is added with a count
 * of zero, keeping its own type.
 * @param termFacets - Model of term facets returned from Azul.
 * @param filterState - Filter state.
 * @returns Categories and category values built from Azul term facets.
 */
export function transformTermFacets(
  termFacets: AzulTermFacets,
  filterState: SelectedFilter[],
): SelectCategory[] {
  const categories: SelectCategory[] = [];

  // Build categories and category values from term facets.
  return Object.keys(termFacets).reduce((accum, key) => {
    const termFacet = termFacets[key];
    // Build a map of filter state category values for the category, keyed by their strings, so a value matches its
    // term whatever its type.
    const filterStateValues = new Map(
      filterState
        .find(({ categoryKey }) => categoryKey === key)
        ?.value.map((value) => [String(value), value]),
    );

    // Build category values from terms of term facet.
    const categoryValues: SelectCategoryValue[] = termFacet.terms.map(
      (term) => {
        // Delete the filter state category value, if any; the term facet term equivalent will build the select
        // category value.
        filterStateValues.delete(String(term.term));
        return {
          count: term.count,
          key: term.term,
          label: term.term ?? LABEL.UNSPECIFIED,
          selected: false, // Selected state updated in filter hook.
        };
      },
    );

    // Add remaining filter state category values to the category values. This allows us to maintain the selected
    // state of values that are selected but possibly filtered out from subsequent category selection.
    // Selected category values filtered out are assigned a zero count.
    for (const term of filterStateValues.values()) {
      categoryValues.push({
        count: 0,
        key: term,
        label: String(term ?? LABEL.UNSPECIFIED),
        selected: false, // Selected state updated in filter hook
      });
    }

    // Build category and add to set of categories.
    const category: SelectCategory = {
      key,
      label: "", // Label is applied in filter hook where it has access to the config.
      values: categoryValues,
    };
    accum.push(category);

    return accum;
  }, categories);
}
