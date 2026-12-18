import { jest } from "@jest/globals";

/**
 * Stubs window.matchMedia (absent in jsdom) so every media query matches, which puts the page below every breakpoint.
 * @returns Function restoring jsdom's missing matchMedia.
 */
export function mockMatchMediaMatchesAll(): () => void {
  Object.defineProperty(window, "matchMedia", {
    configurable: true,
    value: (query: string) => ({
      addEventListener: jest.fn(),
      addListener: jest.fn(),
      dispatchEvent: jest.fn(),
      matches: true,
      media: query,
      onchange: null,
      removeEventListener: jest.fn(),
      removeListener: jest.fn(),
    }),
    writable: true,
  });
  return () => {
    Reflect.deleteProperty(window, "matchMedia");
  };
}
