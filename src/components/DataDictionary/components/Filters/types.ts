import { RowData, Table } from "@tanstack/react-table";
import type { ReactNode } from "react";
import type {
  Attribute,
  DataDictionaryDownload,
} from "../../../../common/entities";

/**
 * Column filter buttons by column id, for moving focus to a column's button once its tags are gone.
 */
export type ColumnFilterButtons = Map<string, HTMLButtonElement>;

/**
 * Props for the ColumnFilterButtonsProvider component.
 */
export interface ColumnFilterButtonsProviderProps {
  children: ReactNode;
}

/**
 * Props for the Filters component.
 */
export interface FiltersProps<T extends RowData = Attribute> {
  download?: DataDictionaryDownload;
  table: Table<T>;
}
