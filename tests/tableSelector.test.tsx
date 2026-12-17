import { jest } from "@jest/globals";
import type { Table } from "@tanstack/react-table";
import { render, screen } from "@testing-library/react";
import { type ReactNode, useEffect } from "react";
import type { ExploreMode } from "../src/hooks/useExploreMode/types";
import { EXPLORE_MODE } from "../src/hooks/useExploreMode/types";

const ENTITY_LIST_TYPE = "datasets";
const TABLE = { id: "table" } as unknown as Table<unknown>;

const contentMount = jest.fn();
const useAdapter = jest.fn((_entityListType: string) => ({ table: TABLE }));
let mode: ExploreMode;

/**
 * Content rendered with the table, counting its mounts.
 * @returns Content.
 */
function Content(): ReactNode {
  useEffect(() => {
    contentMount();
  }, []);
  return "content";
}

jest.unstable_mockModule("../src/hooks/useExploreMode/useExploreMode", () => ({
  useExploreMode: jest.fn(() => mode),
}));
jest.unstable_mockModule(
  "../src/views/ExploreView/entityList/table/adapter/useAdapter",
  () => ({ useAdapter }),
);

const { TableSelector } =
  await import("../src/views/ExploreView/entityList/table/selector/tableSelector");

beforeEach(() => {
  contentMount.mockClear();
  useAdapter.mockClear();
  mode = EXPLORE_MODE.SS_FETCH_SS_FILTERING;
});

describe("TableSelector", () => {
  it("builds the table for the entity list type and renders its children with it", () => {
    const children = jest.fn((): ReactNode => "content");

    render(
      <TableSelector entityListType={ENTITY_LIST_TYPE}>
        {children}
      </TableSelector>,
    );

    expect(useAdapter).toHaveBeenLastCalledWith(ENTITY_LIST_TYPE);
    expect(children).toHaveBeenCalledWith({ table: TABLE });
    expect(screen.getByText("content").textContent).toBe("content");
  });

  it("keeps its children mounted on a switch between explore modes", () => {
    const children = (): ReactNode => <Content />;
    const { rerender } = render(
      <TableSelector entityListType={ENTITY_LIST_TYPE}>
        {children}
      </TableSelector>,
    );

    for (const exploreMode of [
      EXPLORE_MODE.SS_FETCH_CS_FILTERING,
      EXPLORE_MODE.CS_FETCH_CS_FILTERING,
      EXPLORE_MODE.SS_FETCH_SS_FILTERING,
    ]) {
      mode = exploreMode;
      rerender(
        <TableSelector entityListType={ENTITY_LIST_TYPE}>
          {children}
        </TableSelector>,
      );
    }

    expect(contentMount).toHaveBeenCalledTimes(1);
  });
});
