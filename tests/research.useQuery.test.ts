import { jest } from "@jest/globals";
import { act, renderHook } from "@testing-library/react";
import React, { FormEvent, ReactNode } from "react";
import { QueryContext } from "../src/views/ResearchView/state/query/context";
import { useQuery } from "../src/views/ResearchView/state/query/hooks/UseQuery/hook";
import {
  OnSubmitOptions,
  QueryContextValue,
} from "../src/views/ResearchView/state/query/types";

const CHAT_SUBMITTED_ENTRY = { event: "chat_submitted", params: undefined };

/**
 * Creates a mock form event for testing.
 * @returns Mock FormEvent.
 */
function createMockFormEvent(): FormEvent<HTMLFormElement> {
  return {
    currentTarget: document.createElement("form"),
    preventDefault: jest.fn(),
  } as unknown as FormEvent<HTMLFormElement>;
}

/**
 * An app's own provider's onSubmit: it checks the query like findable-ui's provider, calls onMutate when it accepts the query, and never calls track.
 * @param e - Form event.
 * @param payload - Payload with the query.
 * @param options - Submit options.
 * @returns Promise that resolves once the query is handled.
 */
const customOnSubmit: QueryContextValue["onSubmit"] = async (
  e,
  payload,
  options,
) => {
  e.preventDefault();
  if (options.status.loading) return;
  const query = payload.query.trim();
  if (!query) return;
  options.onMutate?.(e.currentTarget, query);
};

/**
 * Wrapper that supplies QueryContext with an app's own provider value.
 * @param props - Props.
 * @param props.children - Children.
 * @returns The QueryContext provider wrapping the children.
 */
function CustomProvider({ children }: { children: ReactNode }): ReactNode {
  return React.createElement(
    QueryContext.Provider,
    { value: { onSubmit: customOnSubmit } },
    children,
  );
}

/**
 * Renders useQuery inside the app's own provider, and submits each query in turn.
 * @param queries - Queries to submit.
 * @param options - Submit options; defaults to not loading.
 * @param event - Form event to submit with.
 * @returns Promise that resolves once every query is handled.
 */
async function submit(
  queries: string[],
  options: OnSubmitOptions = { status: { loading: false } },
  event = createMockFormEvent(),
): Promise<void> {
  const { result } = renderHook(() => useQuery(), { wrapper: CustomProvider });
  await act(async () => {
    for (const query of queries) {
      await result.current.onSubmit(event, { query }, options);
    }
  });
}

describe("useQuery", () => {
  beforeEach(() => {
    window.dataLayer = [];
  });

  afterEach(() => {
    window.dataLayer = undefined;
  });

  it("sends one chat_submitted event per query an app's own provider accepts", async () => {
    await submit(["diabetes studies", "and where BMI was measured"]);

    expect(window.dataLayer).toStrictEqual([
      CHAT_SUBMITTED_ENTRY,
      CHAT_SUBMITTED_ENTRY,
    ]);
  });

  it("sends no chat_submitted event for an empty query", async () => {
    await submit(["  "]);

    expect(window.dataLayer).toStrictEqual([]);
  });

  it("sends no chat_submitted event for a query submitted while one is loading", async () => {
    await submit(["diabetes studies"], { status: { loading: true } });

    expect(window.dataLayer).toStrictEqual([]);
  });

  it("still calls the caller's onMutate with the form and the query", async () => {
    const onMutate = jest.fn();
    const event = createMockFormEvent();

    await submit(
      ["diabetes studies"],
      { onMutate, status: { loading: false } },
      event,
    );

    expect(onMutate).toHaveBeenCalledTimes(1);
    expect(onMutate).toHaveBeenCalledWith(
      event.currentTarget,
      "diabetes studies",
    );
  });
});
