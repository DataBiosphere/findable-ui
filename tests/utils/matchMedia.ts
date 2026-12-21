import { jest } from "@jest/globals";

/**
 * Stubs window.matchMedia (absent in jsdom) so every media query matches, which puts the page below every breakpoint.
 * @returns Function restoring jsdom's missing matchMedia.
 */
export function mockMatchMediaMatchesAll(): () => void {
  return mockMatchMedia(true).restore;
}

/**
 * Switchable window.matchMedia stub: every media query matches, or none does.
 */
export interface MatchMediaMock {
  restore: () => void;
  setMatches: (matches: boolean) => void;
}

/**
 * Stubs window.matchMedia (absent in jsdom) so every media query matches or none does, switchable between renders.
 * Matching every query puts the page below every breakpoint; matching none puts it above every breakpoint.
 * Each query list reads the current value, so a rerender after `setMatches` sees the new width.
 * @param initialMatches - Whether every media query matches at first.
 * @returns Functions to switch the match and to restore jsdom's missing matchMedia.
 */
export function mockMatchMedia(initialMatches: boolean): MatchMediaMock {
  let matches = initialMatches;
  Object.defineProperty(window, "matchMedia", {
    configurable: true,
    value: (query: string) => ({
      addEventListener: jest.fn(),
      addListener: jest.fn(),
      dispatchEvent: jest.fn(),
      get matches(): boolean {
        return matches;
      },
      media: query,
      onchange: null,
      removeEventListener: jest.fn(),
      removeListener: jest.fn(),
    }),
    writable: true,
  });
  return {
    restore: (): void => {
      Reflect.deleteProperty(window, "matchMedia");
    },
    setMatches: (next: boolean): void => {
      matches = next;
    },
  };
}
