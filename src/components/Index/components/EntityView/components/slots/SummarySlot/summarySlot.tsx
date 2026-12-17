import { Fragment, JSX } from "react";
import { useConfig } from "../../../../../../../hooks/useConfig";

/**
 * Summary slot, rendering the element configured for it on the entity's UI config, e.g. the summary, beside the
 * entity list's buttons.
 * @returns The slot's element, or null when none is configured.
 */
export const SummarySlot = (): JSX.Element | null => {
  const { entityConfig } = useConfig();
  const { ui } = entityConfig;
  const { slots } = ui || {};
  const { summarySlot } = slots || {};

  if (!summarySlot) return null;

  return <Fragment>{summarySlot}</Fragment>;
};
