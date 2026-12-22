import type { ColumnDef } from "@tanstack/react-table";
import type { Row } from "./types";

export const COLUMNS: ColumnDef<Row>[] = [
  { accessorKey: "accession", header: "Accession" },
  { accessorKey: "organism", header: "Organism" },
  { accessorKey: "level", header: "Level" },
];

export const ROWS: Row[] = [
  {
    accession: "GCA_000001405.29",
    level: "Chromosome",
    organism: "Homo sapiens",
  },
  {
    accession: "GCA_000001635.9",
    level: "Chromosome",
    organism: "Mus musculus",
  },
  {
    accession: "GCA_000002035.4",
    level: "Chromosome",
    organism: "Danio rerio",
  },
  {
    accession: "GCA_000001215.4",
    level: "Chromosome",
    organism: "Drosophila melanogaster",
  },
];

// Two pages, as a server-side table loads them. The table sets no `getRowId`, so row ids are indexes and each page reuses them.
export const PAGES: Row[][] = [ROWS.slice(0, 2), ROWS.slice(2)];
