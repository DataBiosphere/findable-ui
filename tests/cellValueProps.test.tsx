import type { ChipProps, LinkProps } from "@mui/material";
import type { ColumnDef } from "@tanstack/react-table";
import "@testing-library/jest-dom";
import { render, screen } from "@testing-library/react";
import type { ReactNode } from "react";
import { BasicCell } from "../src/components/DataDictionary/components/Table/components/BasicCell/basicCell";
import { ChipCell } from "../src/components/Table/components/TableCell/components/ChipCell/chipCell";
import { CodeCell } from "../src/components/Table/components/TableCell/components/CodeCell/codeCell";
import { LinkCell } from "../src/components/Table/components/TableCell/components/LinkCell/linkCell";
import { StatusChipCell } from "../src/components/Table/components/TableCell/components/StatusChipCell/statusChipCell";
import type { ComponentConfig } from "../src/config/entities";
import { STATUS_CHIP_PROPS } from "../src/contracts/cc/StatusChip/constants";
import { StatusChip } from "../src/contracts/cc/StatusChip/statusChip";
import type { StatusChipProps } from "../src/contracts/cc/StatusChip/types";
import { renderChipStyles } from "./utils/chipStyles";
import { recordInsertedRules } from "./utils/emotionStyles";

/*
 * These cells type their props by the value getter they read. The view builders and column
 * definitions below carry no casts: `npm run test-compile` fails if a cell's props go back to
 * the full TanStack cell context, whose generic getter a plain function does not satisfy.
 */

interface Row {
  code: string;
  label: string;
  url: string;
}

const ROW: Row = {
  code: "GRCh38",
  label: "Explore",
  url: "https://www.example.com",
};

type ViewBuilder<C extends ComponentConfig["component"]> = NonNullable<
  ComponentConfig<C, Row>["viewBuilder"]
>;

const buildBasic: ViewBuilder<typeof BasicCell> = (row) => ({
  getValue: (): ReactNode => row.label,
});

const buildChip: ViewBuilder<typeof ChipCell> = (row) => ({
  getValue: (): ChipProps => ({ label: row.label }),
});

const buildCode: ViewBuilder<typeof CodeCell> = (row) => ({
  getValue: (): ReactNode => row.code,
});

const buildLink: ViewBuilder<typeof LinkCell> = (row) => ({
  getValue: (): LinkProps => ({ children: row.label, href: row.url }),
});

const buildStatusChip: ViewBuilder<typeof StatusChipCell> = (row) => ({
  getValue: (): StatusChipProps => ({
    color: STATUS_CHIP_PROPS.COLOR.SUCCESS,
    label: row.label,
  }),
});

recordInsertedRules();

describe("BasicCell", () => {
  it("renders the value from a view builder's getter", () => {
    render(<BasicCell {...buildBasic(ROW)} />);
    expect(screen.getByText(ROW.label)).toBeInTheDocument();
  });

  it("type-checks as a TanStack column cell", () => {
    // `npm run test-compile` enforces this; the expectation only keeps the column in use.
    const column: ColumnDef<Row, ReactNode> = {
      accessorKey: "label",
      cell: BasicCell,
    };
    expect(column.cell).toBe(BasicCell);
  });
});

describe("ChipCell", () => {
  it("renders the chip from a view builder's getter", () => {
    render(<ChipCell {...buildChip(ROW)} />);
    expect(screen.getByText(ROW.label)).toBeInTheDocument();
  });

  it("type-checks as a TanStack column cell", () => {
    // `npm run test-compile` enforces this; the expectation only keeps the column in use.
    const column: ColumnDef<Row, ChipProps> = {
      accessorFn: (row) => ({ label: row.label }),
      cell: ChipCell,
      id: "chip",
    };
    expect(column.cell).toBe(ChipCell);
  });
});

describe("CodeCell", () => {
  it("renders the code from a view builder's getter", () => {
    render(<CodeCell {...buildCode(ROW)} />);
    expect(screen.getByText(ROW.code)).toBeInTheDocument();
  });

  it.each([0, "", false, null, undefined])(
    "renders nothing when the value is %p",
    (value) => {
      const { container } = render(
        <CodeCell getValue={(): ReactNode => value} />,
      );
      expect(container).toBeEmptyDOMElement();
    },
  );

  it("type-checks as a TanStack column cell", () => {
    // `npm run test-compile` enforces this; the expectation only keeps the column in use.
    const column: ColumnDef<Row, ReactNode> = {
      accessorKey: "code",
      cell: CodeCell,
    };
    expect(column.cell).toBe(CodeCell);
  });
});

describe("LinkCell", () => {
  it("renders the link from a view builder's getter", () => {
    render(<LinkCell {...buildLink(ROW)} />);
    expect(screen.getByText(ROW.label)).toHaveAttribute("href", ROW.url);
  });

  it("type-checks as a TanStack column cell", () => {
    // `npm run test-compile` enforces this; the expectation only keeps the column in use.
    const column: ColumnDef<Row, LinkProps> = {
      accessorFn: (row) => ({ children: row.label, href: row.url }),
      cell: LinkCell,
      id: "link",
    };
    expect(column.cell).toBe(LinkCell);
  });
});

describe("StatusChipCell", () => {
  it("renders the status chip from a view builder's getter", () => {
    render(<StatusChipCell {...buildStatusChip(ROW)} />);
    expect(screen.getByText(ROW.label)).toBeInTheDocument();
  });

  it("draws the getter's colour as a StatusChip", () => {
    // A plain MUI Chip with the same colour draws MUI's own filled success colours, not StatusChip's.
    expect(
      renderChipStyles(<StatusChipCell {...buildStatusChip(ROW)} />),
    ).toEqual(
      renderChipStyles(
        <StatusChip
          color={STATUS_CHIP_PROPS.COLOR.SUCCESS}
          label={ROW.label}
        />,
      ),
    );
  });

  it("renders nothing for a row with no status", () => {
    const { container } = render(
      <StatusChipCell getValue={(): null => null} />,
    );
    expect(container).toBeEmptyDOMElement();
  });

  it("applies the cell's className over one in the getter's value", () => {
    // `Omit` doesn't stop a wider value, such as full `StatusChipProps`, carrying a `className`.
    const value: StatusChipProps = {
      className: "getter-class",
      color: STATUS_CHIP_PROPS.COLOR.SUCCESS,
      label: ROW.label,
    };
    const { container } = render(
      <StatusChipCell
        className="cell-class"
        getValue={(): StatusChipProps => value}
      />,
    );
    const chip = container.querySelector(".MuiChip-root");
    expect(chip).toHaveClass("cell-class");
    expect(chip).not.toHaveClass("getter-class");
  });

  it("type-checks as a TanStack column cell", () => {
    // `npm run test-compile` enforces this; the expectation only keeps the column in use.
    const column: ColumnDef<Row, StatusChipProps | null> = {
      accessorFn: (row) => ({
        color: STATUS_CHIP_PROPS.COLOR.SUCCESS,
        label: row.label,
      }),
      cell: StatusChipCell,
      id: "status",
    };
    expect(column.cell).toBe(StatusChipCell);
  });
});
