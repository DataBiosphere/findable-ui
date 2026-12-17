/**
 * Expanded reset option added to the TanStack table options.
 */
export interface ExpandedResetOptions {
  /**
   * Called in place of resetting the table's expanded rows, for a table whose expanded rows are held elsewhere, e.g. by
   * explore state for each entity. Takes the `defaultState` argument of TanStack's `resetExpanded`: `true` resets to no
   * expanded rows, otherwise to the initial expanded rows.
   */
  onExpandedReset?: (defaultState?: boolean) => void;
}
