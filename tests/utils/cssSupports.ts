import { jest } from "@jest/globals";

/**
 * Mocks the browser's CSS.supports, which decides whether the page scroll layout is supported.
 * @param supports - Result, or a mock to inspect calls.
 * @returns The mock.
 */
export function mockCssSupports(
  supports: boolean | jest.Mock<(condition: string) => boolean>,
): jest.Mock<(condition: string) => boolean> {
  const mock =
    typeof supports === "boolean" ? jest.fn(() => supports) : supports;
  Object.defineProperty(globalThis, "CSS", {
    configurable: true,
    value: { supports: mock },
  });
  return mock;
}
