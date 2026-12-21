import { jest } from "@jest/globals";
import {
  createColumnHelper,
  getCoreRowModel,
  getSortedRowModel,
  TableOptions,
  useReactTable,
} from "@tanstack/react-table";
import { fireEvent, render, renderHook, screen } from "@testing-library/react";
import { JSX } from "react";
import { COLUMN_DEF } from "../src/components/Table/common/columnDef";
import { STICKY_HEAD_COLUMNS } from "../src/components/Table/common/constants";
import { ROW_DIRECTION } from "../src/components/Table/common/entities";
import { TableBody } from "../src/components/Table/components/TableBody/tableBody";
import {
  STICKY_HEAD_CONTEXT_VALUE,
  TableHeadContext,
} from "../src/components/Table/components/TableHead/context";
import { TableHead } from "../src/components/Table/components/TableHead/tableHead";
import { VirtualizedRow } from "../src/components/Table/components/TableRows/components/VirtualizedRow/virtualizedRow";
import { ROW_PREVIEW } from "../src/components/Table/features/RowPreview/constants";
import {
  VIRTUALIZATION,
  VIRTUALIZATION_SCROLL_ELEMENT,
} from "../src/components/Table/features/Virtualization/constants";
import { observeColumnTracks } from "../src/components/Table/hooks/UseStickyHeadColumns/utils";
import { useVirtualization } from "../src/components/Table/hooks/UseVirtualization/hook";
import type {
  TableVirtualizer,
  UseVirtualizationProps,
} from "../src/components/Table/hooks/UseVirtualization/types";
import {
  getScrollMargin,
  observeScrollMargin,
  supportsPageScroll,
} from "../src/components/Table/hooks/UseVirtualization/utils";
import { useVirtualizationScrollElement } from "../src/components/Table/hooks/UseVirtualizationScrollElement/hook";
import { getServerScrollElement } from "../src/components/Table/hooks/UseVirtualizationScrollElement/utils";
import { SUPPORTS_SCROLL_DRIVEN_ANIMATIONS } from "../src/styles/common/constants/supports";
import { mockCssSupports } from "./utils/cssSupports";

interface Row {
  name: string;
}

const columnHelper = createColumnHelper<Row>();
const COLUMNS = [columnHelper.accessor("name", { header: "Name" })];
const LONG_DATA: Row[] = Array.from({ length: 200 }, (_, index) => ({
  name: `row ${index}`,
}));
// Layout for the virtualized row tests: the scroll box (and jsdom's 768px window) shows about a dozen 56px rows.
const ROW_HEIGHT = 56;
const SCROLL_BOX_HEIGHT = 700;
// Options that register the virtualization feature and enable it; each test chooses the scroll element.
const VIRTUALIZED: Partial<TableOptions<Row>> = {
  _features: [VIRTUALIZATION],
  enableVirtualization: true,
};

/**
 * Renders a sortable, selectable table's head, as the pinned copy or the table's own.
 * @param props - Component props.
 * @param props.copy - Whether to render it as the pinned copy of the head.
 * @returns The table head, in a table, with the selection count.
 */
function InteractiveHead({ copy = false }: { copy?: boolean }): JSX.Element {
  const table = useReactTable<Row>({
    columns: [COLUMN_DEF.ROW_SELECTION as (typeof COLUMNS)[number], ...COLUMNS],
    data: [{ name: "a" }, { name: "b" }],
    enableRowSelection: true,
    enableSortingInteraction: true,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
  } as TableOptions<Row>);
  const head = <TableHead tableInstance={table} />;
  return (
    <>
      <table>
        {copy ? (
          <TableHeadContext.Provider value={STICKY_HEAD_CONTEXT_VALUE}>
            {head}
          </TableHeadContext.Provider>
        ) : (
          head
        )}
      </table>
      <output data-testid="selected">
        {Object.keys(table.getState().rowSelection).length}
      </output>
      <output data-testid="sorting">
        {JSON.stringify(table.getState().sorting)}
      </output>
    </>
  );
}

/**
 * Builds a virtualizer stub with the given items, total size and page offset.
 * @param items - Start and end offsets of the rendered rows, including the page offset.
 * @param totalSize - Total size of all rows, excluding the page offset.
 * @param scrollMargin - Table body's offset from the top of the page.
 * @returns The virtualizer stub.
 */
function stubVirtualizer(
  items: { end: number; start: number }[],
  totalSize: number,
  scrollMargin: number,
): TableVirtualizer {
  return {
    getTotalSize: () => totalSize,
    getVirtualItems: () => items,
    options: { scrollMargin },
  } as unknown as TableVirtualizer;
}

/**
 * Renders the upper or lower spacer row and returns its height.
 * @param isUpperRow - Whether to render the spacer above the rows.
 * @param virtualizer - Virtualizer stub.
 * @returns The spacer cell's height, or undefined when no spacer renders.
 */
function spacerHeight(
  isUpperRow: boolean,
  virtualizer: TableVirtualizer,
): string | undefined {
  const { container } = render(
    <table>
      <tbody>
        <VirtualizedRow isUpperRow={isUpperRow} virtualizer={virtualizer} />
      </tbody>
    </table>,
  );
  return container.querySelector("td")?.style.height;
}

/**
 * Builds a table container with its pinned head copy just before it, as the Table renders them.
 * @param tableHtml - The table's markup.
 * @returns The head copy and the container.
 */
function renderTableScroll(tableHtml = "<table></table>"): {
  container: HTMLDivElement;
  stickyHead: HTMLDivElement;
} {
  const wrapper = document.createElement("div");
  const stickyHead = document.createElement("div");
  const container = document.createElement("div");
  container.innerHTML = tableHtml;
  wrapper.append(stickyHead, container);
  return { container, stickyHead };
}

describe("Scrolling index table", () => {
  afterEach(() => {
    jest.restoreAllMocks();
    // Property overrides aren't mocks; undo them so they don't leak between tests.
    Reflect.deleteProperty(globalThis, "CSS");
    Reflect.deleteProperty(window, "scrollY");
  });

  describe("VirtualizedRow", () => {
    it("discounts the table's offset from the top of the page from the spacer rows", () => {
      // Rows 2–3 of 5 (each 100px) are rendered; the table body starts 500px down the page.
      const virtualizer = stubVirtualizer(
        [
          { end: 700, start: 600 },
          { end: 800, start: 700 },
        ],
        500,
        500,
      );
      expect(spacerHeight(true, virtualizer)).toBe("100px");
      expect(spacerHeight(false, virtualizer)).toBe("200px");
    });

    it("renders no spacer above the first row", () => {
      const virtualizer = stubVirtualizer([{ end: 600, start: 500 }], 100, 500);
      expect(spacerHeight(true, virtualizer)).toBeUndefined();
    });
  });

  describe("useVirtualization", () => {
    /**
     * Renders the hook with a one-row table built from the given options.
     * @param options - Table options, e.g. the features and the virtualization options.
     * @returns The hook's result.
     */
    function renderVirtualization(
      options: Partial<TableOptions<Row>>,
    ): UseVirtualizationProps<Row> {
      const { result } = renderHook(() => {
        const table = useReactTable<Row>({
          columns: COLUMNS,
          data: [{ name: "a" }],
          getCoreRowModel: getCoreRowModel(),
          ...options,
        });
        return useVirtualization({
          rowDirection: ROW_DIRECTION.DEFAULT,
          table,
        });
      });
      return result.current;
    }

    it.each([
      [
        "a table without the feature, even with virtualization enabled",
        { enableVirtualization: true },
      ],
      [
        "a table with the feature that doesn't enable it",
        { _features: [VIRTUALIZATION] },
      ],
    ])("builds no virtualizer for %s", (_, options) => {
      const { pageScroll, virtualizer } = renderVirtualization({
        ...options,
        virtualizationScrollElement: VIRTUALIZATION_SCROLL_ELEMENT.PAGE,
      });
      expect(virtualizer).toBeUndefined();
      expect(pageScroll).toBe(false);
    });

    it("virtualizes against the page when the table chooses the page, even where the browser lacks the page scroll layout", () => {
      mockCssSupports(false);
      const { pageScroll, virtualizer } = renderVirtualization({
        ...VIRTUALIZED,
        virtualizationScrollElement: VIRTUALIZATION_SCROLL_ELEMENT.PAGE,
      });
      expect(virtualizer?.options.getScrollElement()).toBe(window);
      expect(pageScroll).toBe(true);
    });

    it("virtualizes against the table's own scroll box when the table chooses it", () => {
      const { pageScroll, scrollElementRef, virtualizer } =
        renderVirtualization({
          ...VIRTUALIZED,
          virtualizationScrollElement: VIRTUALIZATION_SCROLL_ELEMENT.TABLE,
        });
      scrollElementRef.current = document.createElement("div");
      expect(virtualizer?.options.getScrollElement()).toBe(
        scrollElementRef.current,
      );
      expect(pageScroll).toBe(false);
    });

    it("throws when the table enables virtualization without a scroll element", () => {
      jest.spyOn(console, "error").mockImplementation(() => undefined);
      expect(() => renderVirtualization(VIRTUALIZED)).toThrow(
        "virtualizationScrollElement",
      );
    });

    it('observes the table\'s offset again when rows come back, e.g. after "No Results"', () => {
      const observe = jest.fn();
      jest.spyOn(globalThis, "ResizeObserver").mockImplementation(
        () =>
          ({
            disconnect: jest.fn(),
            observe,
            unobserve: jest.fn(),
          }) as unknown as ResizeObserver,
      );
      const container = document.createElement("div");
      const { rerender } = renderHook(
        ({ data }: { data: Row[] }) => {
          const table = useReactTable<Row>({
            ...VIRTUALIZED,
            columns: COLUMNS,
            data,
            getCoreRowModel: getCoreRowModel(),
            virtualizationScrollElement: VIRTUALIZATION_SCROLL_ELEMENT.PAGE,
          });
          const result = useVirtualization({
            rowDirection: ROW_DIRECTION.DEFAULT,
            table,
          });
          // The Table renders its container only while there are rows.
          result.scrollElementRef.current = data.length > 0 ? container : null;
          return result;
        },
        { initialProps: { data: [] as Row[] } },
      );
      expect(observe).not.toHaveBeenCalled();
      rerender({ data: [{ name: "a" }] });
      expect(observe).toHaveBeenCalledTimes(1);
    });
  });

  describe("useVirtualizationScrollElement", () => {
    it("chooses the table's own scroll box where the browser lacks the page scroll layout", () => {
      mockCssSupports(false);
      const { result } = renderHook(() => useVirtualizationScrollElement());
      expect(result.current).toBe(VIRTUALIZATION_SCROLL_ELEMENT.TABLE);
    });

    it("chooses the page on the server and in the hydration render, as the page scroll layout renders there", () => {
      expect(getServerScrollElement()).toBe(VIRTUALIZATION_SCROLL_ELEMENT.PAGE);
    });

    it("chooses the page where the browser supports the page scroll layout", () => {
      mockCssSupports(true);
      const { result } = renderHook(() => useVirtualizationScrollElement());
      expect(result.current).toBe(VIRTUALIZATION_SCROLL_ELEMENT.PAGE);
    });
  });

  describe("TableBody", () => {
    /**
     * Renders a 200-row table's body, virtualized as the given options say.
     * @param props - Props.
     * @param props.options - Table options, e.g. the features and the virtualization options.
     * @returns The table body in its scroll box.
     */
    function LongTableBody({
      options,
    }: {
      options: Partial<TableOptions<Row>>;
    }): JSX.Element {
      const table = useReactTable<Row>({
        _features: [ROW_PREVIEW],
        columns: COLUMNS,
        data: LONG_DATA,
        getCoreRowModel: getCoreRowModel(),
        ...options,
      });
      const { rows, scrollElementRef, virtualizer } = useVirtualization({
        rowDirection: ROW_DIRECTION.DEFAULT,
        table,
      });
      return (
        <div ref={scrollElementRef}>
          <table>
            <TableBody
              rowDirection={ROW_DIRECTION.DEFAULT}
              rows={rows}
              tableInstance={table}
              virtualizer={virtualizer}
            />
          </table>
        </div>
      );
    }

    it("renders every row, and no spacer row, for a table that doesn't virtualize its rows", () => {
      render(<LongTableBody options={{}} />);
      expect(screen.getAllByRole("row")).toHaveLength(LONG_DATA.length);
      expect(screen.getByText("row 199")).toBeTruthy();
    });

    /**
     * Gives every element a layout, which jsdom lacks: the virtualizer reads the scroll box's height from clientHeight and each
     * row's height from offsetHeight.
     */
    function mockLayout(): void {
      jest
        .spyOn(HTMLElement.prototype, "clientHeight", "get")
        .mockReturnValue(SCROLL_BOX_HEIGHT);
      jest
        .spyOn(HTMLElement.prototype, "offsetHeight", "get")
        .mockReturnValue(ROW_HEIGHT);
    }

    it.each([
      ["the table's own scroll box", VIRTUALIZATION_SCROLL_ELEMENT.TABLE],
      [
        "the page, where the browser lacks the page scroll layout",
        VIRTUALIZATION_SCROLL_ELEMENT.PAGE,
      ],
    ])(
      "renders the rows in view and the overscan, not every row, for a table that virtualizes them against %s",
      (_, scrollElement) => {
        mockCssSupports(false);
        mockLayout();
        // The page is at its top. (Each test's cleanup removes the property, so set it here.)
        Object.defineProperty(window, "scrollY", {
          configurable: true,
          value: 0,
        });
        render(
          <LongTableBody
            options={{
              _features: [ROW_PREVIEW, VIRTUALIZATION],
              enableVirtualization: true,
              virtualizationScrollElement: scrollElement,
            }}
          />,
        );
        // The first rows are in view; the rows past the overscan aren't rendered.
        expect(screen.getByText("row 0")).toBeTruthy();
        const rendered = screen.getAllByRole("row").length;
        expect(rendered).toBeGreaterThan(1);
        expect(rendered).toBeLessThan(LONG_DATA.length / 2);
        expect(screen.queryByText("row 199")).toBeNull();
      },
    );
  });

  describe("useVirtualization utils", () => {
    it("measures the table body's offset from the top of the page", () => {
      const container = document.createElement("div");
      const tbody = document.createElement("tbody");
      container.appendChild(tbody);
      jest
        .spyOn(tbody, "getBoundingClientRect")
        .mockReturnValue({ top: 120 } as DOMRect);
      Object.defineProperty(window, "scrollY", {
        configurable: true,
        value: 400,
      });
      expect(getScrollMargin(container)).toBe(520);
    });

    it("observes nothing without a container", () => {
      expect(observeScrollMargin(null, jest.fn())).toBeUndefined();
    });

    it("supports the page scroll layout only where the browser supports the feature query", () => {
      const supports = mockCssSupports(false);
      expect(supportsPageScroll()).toBe(false);
      supports.mockReturnValue(true);
      expect(supportsPageScroll()).toBe(true);
      expect(supports).toHaveBeenCalledWith(SUPPORTS_SCROLL_DRIVEN_ANIMATIONS);
    });
  });

  describe("useStickyHeadColumns utils", () => {
    it("gives the pinned head copy the table's computed column widths, and removes them on cleanup", () => {
      const { container, stickyHead } = renderTableScroll();
      jest.spyOn(window, "getComputedStyle").mockReturnValue({
        gridTemplateColumns: "200.8px 340px",
      } as CSSStyleDeclaration);
      const cleanup = observeColumnTracks(container);
      expect(stickyHead.style.getPropertyValue(STICKY_HEAD_COLUMNS)).toBe(
        "200.8px 340px",
      );
      cleanup?.();
      expect(stickyHead.style.getPropertyValue(STICKY_HEAD_COLUMNS)).toBe("");
    });

    it("observes the table and each of its head cells, so a column changing width alone is caught", () => {
      const observe = jest.fn();
      jest.spyOn(globalThis, "ResizeObserver").mockImplementation(
        () =>
          ({
            disconnect: jest.fn(),
            observe,
            unobserve: jest.fn(),
          }) as unknown as ResizeObserver,
      );
      const { container } = renderTableScroll(
        '<table><thead class="MuiTableHead-root"><tr><th></th><th></th></tr></thead></table>',
      );
      observeColumnTracks(container);
      const table = container.querySelector("table");
      const cells = [...container.querySelectorAll("th")];
      expect(observe.mock.calls.map(([target]) => target)).toEqual([
        table,
        ...cells,
      ]);
    });

    it("observes nothing without a table", () => {
      expect(
        observeColumnTracks(document.createElement("div")),
      ).toBeUndefined();
    });
  });

  describe("TableHead", () => {
    it("keeps the head's controls in the tab order by default", () => {
      render(<InteractiveHead />);
      expect(
        screen.getByRole("button", { name: /Name/ }).getAttribute("tabindex"),
      ).toBe("0");
      expect(screen.getByRole("checkbox").getAttribute("tabindex")).toBeNull();
    });

    it("takes the pinned copy's controls out of the tab order, and keeps them clickable", () => {
      render(<InteractiveHead copy />);
      const sort = screen.getByRole("button", { name: /Name/ });
      const selectAll = screen.getByRole("checkbox");
      expect(sort.getAttribute("tabindex")).toBe("-1");
      expect(selectAll.getAttribute("tabindex")).toBe("-1");
      fireEvent.click(selectAll);
      expect(screen.getByTestId("selected").textContent).toBe("2");
      fireEvent.click(sort);
      expect(screen.getByTestId("sorting").textContent).toContain('"name"');
    });
  });
});
