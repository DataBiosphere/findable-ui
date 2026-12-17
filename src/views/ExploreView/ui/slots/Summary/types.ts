import type { BaseComponentProps } from "../../../../../components/types";

/**
 * Props of the summary.
 * @typeParam R - The app's summary response type.
 */
export interface SummaryProps<R> extends BaseComponentProps {
  apiPath: string;
  entityListType: string;
  mapResponse: (response: R) => [string, string][];
}
