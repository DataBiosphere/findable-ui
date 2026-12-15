import Router, { useRouter } from "next/router";
import { useEffect } from "react";
import { AUTH_STATUS, AuthState } from "../../../auth/types/auth";
import {
  AUTHENTICATION_STATUS,
  AuthenticationState,
} from "../../../auth/types/authentication";
import { escapeRegExp } from "../../../common/utils";
import { ROUTE } from "../../../routes/constants";
import { useRouteHistory } from "../../useRouteHistory";
import { INACTIVITY_PARAM } from "./useSessionTimeout";

/**
 * Placeholder origin that `getQueryCallbackUrl` resolves a `callbackUrl` against.
 */
const CALLBACK_URL_BASE = "https://callback.invalid";

/**
 * Once both the auth and authentication states settle, navigates to the
 * same-origin `callbackUrl` in the query, or else to the most recent route that
 * isn't the login page (of the last two), without its query string when the
 * query starts with the inactivity parameter; see `transformRoute`. Falls back to
 * the root route.
 * @param authState - Auth state; settled when its status is SETTLED.
 * @param authenticationState - Authentication state; settled when its status is SETTLED.
 */
export const useSessionActive = (
  authState: AuthState,
  authenticationState: AuthenticationState,
): void => {
  const { status: authStatus } = authState;
  const { status: authenticationStatus } = authenticationState;
  const { query } = useRouter();
  const { callbackUrl } = useRouteHistory(2);
  const isReady =
    authenticationStatus === AUTHENTICATION_STATUS.SETTLED &&
    authStatus === AUTH_STATUS.SETTLED;
  const queryCallbackUrl = getQueryCallbackUrl(query.callbackUrl);

  useEffect(() => {
    if (!isReady) return;
    Router.push(queryCallbackUrl ?? callbackUrl(transformRoute));
    // eslint-disable-next-line react-hooks/exhaustive-deps -- queryCallbackUrl is intentionally omitted: this effect is a one-shot post-settle redirect, capturing the URL at first settle rather than re-firing each time the query changes.
  }, [callbackUrl, isReady]);
};

/**
 * Extracts a same-origin `callbackUrl` path from a Next.js router query value.
 * Next middleware (`withAuth`) appends `?callbackUrl=<original-path>` when it
 * redirects an unauthenticated request to the sign-in page; honoring this
 * keeps the consumer aligned with the standard NextAuth + middleware contract.
 *
 * Only accepts same-origin paths, so the value can be safely passed to
 * `Router.push`, which does not perform its own same-origin filtering. The
 * value must start with `/`, and is then resolved the way the browser resolves
 * it, against a placeholder origin (so this also runs during server rendering).
 * It is rejected when it doesn't parse as a URL, when the resolved URL has
 * another origin, or when its path
 * starts with `//`, which a browser treats as another host. The resolved path,
 * not the raw value, is returned.
 *
 * @param value - Raw `callbackUrl` query value (string, string[], or undefined).
 * @returns The same-origin path, or `undefined` when missing or unsafe.
 */
export function getQueryCallbackUrl(
  value: string | string[] | undefined,
): string | undefined {
  const raw = Array.isArray(value) ? value[0] : value;
  if (typeof raw !== "string" || !raw.startsWith("/")) return undefined;
  let url: URL;
  try {
    url = new URL(raw, CALLBACK_URL_BASE);
  } catch {
    // Not a valid URL: reject it.
    return undefined;
  }
  if (url.origin !== CALLBACK_URL_BASE) return undefined;
  if (url.pathname.startsWith("//")) return undefined;
  return url.pathname + url.search + url.hash;
}

/**
 * Finds the most recent route in the history that is not the login route, removing its query string when the query starts
 * with the inactivity timeout parameter.
 * The inactivity timeout query parameter is appended to a URL to indicate that a session has expired. This function iterates
 * through the history from most recent, skipping any routes that lead to the login page, and returns the first route
 * that isn't the login route. When the query string starts with the inactivity timeout parameter, the whole query string
 * is removed.
 * @param routes - An array of routes representing the navigation history, most recent first.
 * @returns The most recent route that isn't the login route, without its query string when the query starts with the
 * inactivity timeout parameter, or `undefined` if no such route is found.
 */
export function transformRoute(routes: string[]): string | undefined {
  for (const route of routes) {
    if (route === ROUTE.LOGIN) {
      continue;
    }
    return route?.replace(
      new RegExp(`\\?${escapeRegExp(INACTIVITY_PARAM)}(?:$|[=&].*)`),
      "",
    );
  }
}
