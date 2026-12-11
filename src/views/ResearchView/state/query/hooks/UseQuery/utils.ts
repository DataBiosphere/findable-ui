import { track } from "../../../../../../common/analytics/analytics";
import { EVENT_NAME } from "../../../../../../common/analytics/entities";
import { QueryContextValue } from "../../types";

/**
 * Wraps a provider's onSubmit so that it sends the `chat_submitted` event when the provider calls `options.onMutate`, before the caller's own `onMutate`.
 * @param onSubmit - The onSubmit supplied by the QueryContext provider.
 * @returns An onSubmit that sends `chat_submitted` for each accepted query.
 */
export function withChatSubmittedTracking(
  onSubmit: QueryContextValue["onSubmit"],
): QueryContextValue["onSubmit"] {
  return (e, payload, options) =>
    onSubmit(e, payload, {
      ...options,
      onMutate: (form, query): void => {
        track(EVENT_NAME.CHAT_SUBMITTED);
        options.onMutate?.(form, query);
      },
    });
}
