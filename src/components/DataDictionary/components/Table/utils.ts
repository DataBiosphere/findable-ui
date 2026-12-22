import { Row, RowData, Table } from "@tanstack/react-table";
import { Attribute, Class } from "../../../../common/entities";
import { isSelectingText } from "../../../Table/components/TableFeatures/RowExpanding/utils";
import { ClassMeta } from "./types";

/**
 * Builds class meta data from classes.
 * Metadata is used to display class title and description above each "grouped" table.
 * @param classes - Class entities.
 * @returns Class meta data.
 */
export const buildClassMeta = <T extends RowData = Attribute>(
  classes: Class<T>[],
): ClassMeta => {
  return Object.fromEntries(
    classes.map(({ description, name, title }) => [
      name,
      { description, title },
    ]),
  );
};

/**
 * Builds table data from classes.
 * RowData contains attributes of a class and a classKey property `Class["name"]` to identify the class the row belongs to.
 * `classKey` is used to group rows by class.
 * @param classes - Class entities.
 * @returns Table data.
 */
export const buildTableData = <T extends RowData = Attribute>(
  classes: Class<T>[],
): T[] => {
  return classes
    .map(({ attributes, name: classKey }) =>
      attributes.map((attribute) => ({
        ...(attribute as unknown as Attribute),
        classKey,
      })),
    )
    .flat() as T[];
};

/**
 * Returns whether a row's details can open: always by preview in the preview mode, and by disclosure when the row can be disclosed.
 * @param row - Row.
 * @param table - Table instance.
 * @returns True when a click opens or closes the row's details.
 */
export const getCanOpenRowDetails = <T extends RowData>(
  row: Row<T>,
  table: Table<T>,
): boolean => {
  return isRowPreviewMode(table) || row.getCanDisclose();
};

/**
 * Returns whether the data dictionary opens a row's details by preview, in place of disclosure.
 * Preview takes precedence when the app sets `enableRowPreview: true` in the dictionary's table options.
 * @param table - Table instance.
 * @returns True when the table previews rows.
 */
export const isRowPreviewMode = <T extends RowData>(
  table: Table<T>,
): boolean => {
  return table.options.enableRowPreview === true;
};

/**
 * Opens or closes a row's details, by preview in the preview mode and by disclosure otherwise.
 * Does nothing while the user is selecting text, so selecting a value in a row does not toggle it.
 * @param row - Row to toggle.
 * @param table - Table instance.
 */
export const toggleRowDetails = <T extends RowData>(
  row: Row<T>,
  table: Table<T>,
): void => {
  if (isSelectingText()) return;
  if (!getCanOpenRowDetails(row, table)) return;
  if (isRowPreviewMode(table)) {
    row.togglePreview();
    return;
  }
  row.toggleDisclosed();
};
