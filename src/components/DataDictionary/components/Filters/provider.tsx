import { JSX, useState } from "react";
import { ColumnFilterButtonsContext } from "./context";
import type {
  ColumnFilterButtons,
  ColumnFilterButtonsProviderProps,
} from "./types";

/**
 * Provides a map of the column filter buttons by column id, filled by `ColumnFilters` and read by `ColumnFilterTags`.
 * @param props - Component props.
 * @param props.children - Children; the column filters and their tags.
 * @returns The provider.
 */
export const ColumnFilterButtonsProvider = ({
  children,
}: ColumnFilterButtonsProviderProps): JSX.Element => {
  // One map for the provider's lifetime; the buttons register themselves through their refs.
  const [buttons] = useState<ColumnFilterButtons>(() => new Map());
  return (
    <ColumnFilterButtonsContext.Provider value={buttons}>
      {children}
    </ColumnFilterButtonsContext.Provider>
  );
};
