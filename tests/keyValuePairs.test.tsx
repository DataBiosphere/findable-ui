import { jest } from "@jest/globals";
import { render, screen } from "@testing-library/react";
import type { JSX, ReactNode } from "react";
import {
  KeyValue,
  KeyValuePairs,
  KeyValues,
} from "../src/components/common/KeyValuePairs/keyValuePairs";

const KEY_VALUE_PAIRS: KeyValues = new Map([
  ["Portal", "CELLxGENE"],
  ["Species", "Human"],
]);

/**
 * Renders the key value tuple it receives as JSON, to show what KeyValuePairs passes.
 * @param props - Component props.
 * @param props.children - Key and value elements.
 * @param props.keyValue - Key value tuple from KeyValuePairs.
 * @returns A div with the tuple in a data attribute.
 */
function RecordKeyValue({
  children,
  keyValue,
}: {
  children: ReactNode;
  keyValue: KeyValue;
}): JSX.Element {
  return (
    <div data-key-value={JSON.stringify(keyValue)} data-testid="key-value">
      {children}
    </div>
  );
}

describe("KeyValuePairs", () => {
  let consoleErrorSpy: jest.SpiedFunction<typeof console.error>;

  beforeEach(() => {
    consoleErrorSpy = jest
      .spyOn(console, "error")
      .mockImplementation(() => undefined);
  });

  afterEach(() => {
    consoleErrorSpy.mockRestore();
  });

  it("should render each row with no list wrapper and no keyValue attribute by default", () => {
    const { container } = render(
      <KeyValuePairs keyValuePairs={KEY_VALUE_PAIRS} />,
    );

    expect([...container.children].map((row) => row.textContent)).toEqual([
      "PortalCELLxGENE",
      "SpeciesHuman",
    ]);
    expect(container.querySelector("[keyvalue]")).toBeNull();
    expect(consoleErrorSpy).not.toHaveBeenCalled();
  });

  it("should pass each key value tuple to a custom row element", () => {
    render(
      <KeyValuePairs
        KeyValueElType={RecordKeyValue}
        keyValuePairs={KEY_VALUE_PAIRS}
      />,
    );

    expect(
      screen
        .getAllByTestId("key-value")
        .map((row) => row.getAttribute("data-key-value")),
    ).toEqual(['["Portal","CELLxGENE"]', '["Species","Human"]']);
  });
});
