import { createContext } from "react";
import type { ColumnFilterButtons } from "./types";

/**
 * The data dictionary's column filter buttons by column id, so a column filter tag can move focus to its column's
 * button once the last tag is removed. Null outside a `ColumnFilterButtonsProvider`.
 */
export const ColumnFilterButtonsContext =
  createContext<ColumnFilterButtons | null>(null);
