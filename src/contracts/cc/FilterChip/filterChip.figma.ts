// url=https://www.figma.com/design/xZwI610J55BigYvLkOOGV5/Findable-Contract?node-id=154-56
// source=src/contracts/cc/FilterChip/filterChip.tsx
// component=FilterChip
import figma from "figma";

const instance = figma.selectedInstance;

const label = instance.getString("label");
// `state` is left out: hover and pressed draw as enabled, and focused only shows the focus ring and darker background a
// removable chip draws on keyboard focus.

const template = {
  example: figma.code`<FilterChip label="${label}" onClick={onClick} onDelete={onDelete} />`,
  id: "cc-FilterChip",
  imports: [
    'import { FilterChip } from "@databiosphere/findable-ui/lib/contracts/cc/FilterChip/filterChip";',
  ],
  metadata: { nestable: true },
};

export default template;
