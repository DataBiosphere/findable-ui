import type { ReactNode, RefObject } from "react";
import { CategoryView } from "../../../../common/categories/views/types";
import { TrackFilterOpenedFunction } from "../../../../config/entities";
import { OnFilterFn } from "../../../../hooks/useCategoryFilter";
import { SURFACE_TYPE } from "../surfaces/types";

/**
 * Ref to a `Filter`'s label button.
 */
export type FilterLabelRef = RefObject<HTMLButtonElement | null>;

/**
 * Props for the Filter component.
 */
export interface FilterProps {
  categorySection?: string;
  categoryView: CategoryView;
  closeAncestor?: () => void;
  onFilter: OnFilterFn;
  surfaceType: SURFACE_TYPE;
  tags?: ReactNode; // e.g. filter tags
  trackFilterOpened?: TrackFilterOpenedFunction;
}
