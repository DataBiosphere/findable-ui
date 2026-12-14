import { jest } from "@jest/globals";
import type { Table } from "@tanstack/react-table";
import { render, screen } from "@testing-library/react";
import type { ReactNode } from "react";
import type { ExploreMode } from "../src/hooks/useExploreMode/types";
import { EXPLORE_MODE } from "../src/hooks/useExploreMode/types";
import type { TableSelectorProps } from "../src/views/ExploreView/entityList/table/selector/types";

const ENTITY_LIST_TYPE = "datasets";
const TABLE = { id: "table" } as unknown as Table<unknown>;

let mode: ExploreMode;

/**
 * Returns a mock table strategy that renders its name and entity list type, then its children with a stub table.
 * @param name - Strategy name.
 * @returns Mock strategy component.
 */
function mockStrategy(name: string): (props: TableSelectorProps) => ReactNode {
  return function Strategy({
    children,
    entityListType,
  }: TableSelectorProps): ReactNode {
    return (
      <div data-entity-list-type={entityListType} data-testid={name}>
        {children({ table: TABLE })}
      </div>
    );
  };
}

jest.unstable_mockModule("../src/hooks/useExploreMode/useExploreMode", () => ({
  useExploreMode: jest.fn(() => mode),
}));
jest.unstable_mockModule(
  "../src/views/ExploreView/entityList/table/strategies/CSFetchCSFilter/csFetchCSFilter",
  () => ({ CSFetchCSFilter: mockStrategy("CSFetchCSFilter") }),
);
jest.unstable_mockModule(
  "../src/views/ExploreView/entityList/table/strategies/SSFetchCSFilter/ssFetchCSFilter",
  () => ({ SSFetchCSFilter: mockStrategy("SSFetchCSFilter") }),
);
jest.unstable_mockModule(
  "../src/views/ExploreView/entityList/table/strategies/SSFetchSSFilter/ssFetchSSFilter",
  () => ({ SSFetchSSFilter: mockStrategy("SSFetchSSFilter") }),
);

const { TableSelector } =
  await import("../src/views/ExploreView/entityList/table/selector/tableSelector");

describe("TableSelector", () => {
  it.each([
    [EXPLORE_MODE.CS_FETCH_CS_FILTERING, "CSFetchCSFilter"],
    [EXPLORE_MODE.SS_FETCH_CS_FILTERING, "SSFetchCSFilter"],
    [EXPLORE_MODE.SS_FETCH_SS_FILTERING, "SSFetchSSFilter"],
  ])(
    "renders the %s table strategy, %s, with the entity list type",
    (exploreMode, strategy) => {
      mode = exploreMode;

      render(
        <TableSelector entityListType={ENTITY_LIST_TYPE}>
          {(): ReactNode => null}
        </TableSelector>,
      );

      expect(
        screen.getByTestId(strategy).getAttribute("data-entity-list-type"),
      ).toBe(ENTITY_LIST_TYPE);
    },
  );

  it("renders its children with the strategy's table", () => {
    mode = EXPLORE_MODE.SS_FETCH_SS_FILTERING;
    const children = jest.fn((): ReactNode => "content");

    render(
      <TableSelector entityListType={ENTITY_LIST_TYPE}>
        {children}
      </TableSelector>,
    );

    expect(children).toHaveBeenCalledWith({ table: TABLE });
    expect(screen.getByText("content").textContent).toBe("content");
  });
});
