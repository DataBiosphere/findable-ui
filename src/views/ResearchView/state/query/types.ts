import { FormEvent } from "react";
import { Status } from "../types";

/**
 * Options for the onSubmit action.
 */
export interface OnSubmitOptions {
  onError?: (error: Error) => void;
  /**
   * Called once, when the provider accepts the query: after its own checks, such as an empty query or a query already loading, and before it sends the request.
   * `useQuery` sends the `chat_submitted` event at this point, so a provider must call it for each query it accepts, and must not send `chat_submitted` itself.
   */
  onMutate?: (form: HTMLFormElement, query: string) => void;
  onSettled?: (form: HTMLFormElement) => void;
  onSuccess?: (data: unknown) => void;
  status: Status;
}

/**
 * Payload for the onSubmit action.
 */
export interface OnSubmitPayload {
  query: string;
}

/**
 * Context value for the QueryProvider, or for an app's own provider of QueryContext.
 * Forms submit through `useQuery`; see `OnSubmitOptions.onMutate` for when the `chat_submitted` event is sent.
 */
export interface QueryContextValue {
  onSubmit: (
    e: FormEvent<HTMLFormElement>,
    payload: OnSubmitPayload,
    options: OnSubmitOptions,
  ) => Promise<void>;
}
