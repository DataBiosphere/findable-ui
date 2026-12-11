import figma from "figma";

// One entry of icons.figma.batch.json.
interface IconEntry {
  // Local name for an icon whose MUI name clashes with an import that files usually have.
  // `Link` is imported as `LinkIcon` because `Link` clashes with `@mui/material`'s `Link` and `next/link`.
  alias?: string;
  component: string;
  id: string;
}

// `figma.batch` is typed `Record<string, any>`; its shape is the JSON entry's.
const { alias, component, id } = figma.batch as IconEntry;

const specifier = alias ? `${component} as ${alias}` : component;

const template = {
  example: figma.code`<${alias ?? component} />`,
  id,
  imports: [`import { ${specifier} } from "@mui/icons-material";`],
  metadata: { nestable: true },
};

export default template;
