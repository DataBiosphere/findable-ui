/**
 * Merges class names into one className string, leaving out empty values.
 * @param classNames - Class names to merge.
 * @returns The merged className, or undefined when every class name is empty.
 */
export function mergeClassNames(
  ...classNames: (string | undefined)[]
): string | undefined {
  return classNames.filter(Boolean).join(" ") || undefined;
}
