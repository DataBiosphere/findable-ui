import { useContext, useMemo } from "react";
import { QueryContext } from "../../context";
import { QueryContextValue } from "../../types";
import { withChatSubmittedTracking } from "./utils";

/**
 * Hook to access query submission from the QueryContext provider.
 * Its onSubmit sends the `chat_submitted` event, whichever provider supplies QueryContext; see `OnSubmitOptions.onMutate`.
 * @returns Query context value with onSubmit.
 */
export const useQuery = (): QueryContextValue => {
  const { onSubmit } = useContext(QueryContext);
  return useMemo(
    () => ({ onSubmit: withChatSubmittedTracking(onSubmit) }),
    [onSubmit],
  );
};
