import { createContext } from "react";
import type { FilterLabelRef } from "./types";

/**
 * Ref to the enclosing `Filter`'s label button, so its tags can return focus to it once the last one is removed. Null
 * outside a `Filter`.
 */
export const FilterLabelRefContext = createContext<FilterLabelRef | null>(null);
