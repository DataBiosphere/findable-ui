import { mergeClassNames } from "../src/utils/className";

describe("mergeClassNames", () => {
  it.each<[string, (string | undefined)[], string | undefined]>([
    ["joins class names with a space", ["a", "b", "c"], "a b c"],
    ["returns a single class name as is", ["a"], "a"],
    [
      "leaves out undefined class names",
      [undefined, "a", undefined, "b"],
      "a b",
    ],
    ["leaves out empty class names", ["", "a", ""], "a"],
    [
      "returns undefined when every class name is empty",
      ["", undefined],
      undefined,
    ],
    ["returns undefined when given no class names", [], undefined],
  ])("%s", (_, classNames, expected) => {
    expect(mergeClassNames(...classNames)).toBe(expected);
  });
});
