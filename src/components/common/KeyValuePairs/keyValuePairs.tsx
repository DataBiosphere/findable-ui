import { ElementType, Fragment, JSX, ReactNode } from "react";
import { KeyValueElType } from "./components/KeyValueElType/keyValueElType";

export type Key = ReactNode;
export type KeyValue = [Key, Value];
export type Value = ReactNode | ReactNode[];
export type KeyValueFn = (keyValue: KeyValue) => void; // An KeyValue element onClick function.
export type KeyValues = Map<Key, Value>;

/**
 * Props for the KeyValuePairs component.
 */
export interface KeyValuePairsProps {
  KeyElType?: ElementType; // Wrapper element around key.
  KeyValueElType?: ElementType; // Wrapper element around key value tuple.
  keyValuePairs: KeyValues;
  KeyValuesElType?: ElementType; // Wrapper element around key value pairs.
  ValueElType?: ElementType; // Wrapper elements around value.
}

/**
 * Basic key value pairs component.
 * Optional wrapper components for the key values, key value tuple, key and value for complete ui flexibility.
 * @param props - Component props.
 * @param props.KeyElType - Wrapper element around each key; defaults to "span".
 * @param props.KeyValueElType - Wrapper element around each key value tuple; defaults to KeyValueElType.
 * @param props.keyValuePairs - Key value pairs to render.
 * @param props.KeyValuesElType - Wrapper element around the key value pairs; defaults to Fragment.
 * @param props.ValueElType - Wrapper element around each value; defaults to "span".
 * @returns The key value pairs.
 */
export const KeyValuePairs = ({
  KeyElType: Key = "span",
  KeyValueElType: KeyValue = KeyValueElType,
  keyValuePairs,
  KeyValuesElType: KeyValues = Fragment,
  ValueElType: Value = "span",
}: KeyValuePairsProps): JSX.Element => {
  return (
    <KeyValues>
      {[...keyValuePairs].map(([key, value], k) => {
        // Pass through the keyValue to the KeyValue element (for the KeyValueFn if defined).
        const keyValueProps =
          KeyValue === Fragment ? {} : { keyValue: [key, value] };
        return (
          <KeyValue key={`${key}${k}`} {...keyValueProps}>
            <Key>{key}</Key>
            <Value>{value}</Value>
          </KeyValue>
        );
      })}
    </KeyValues>
  );
};
