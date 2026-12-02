// url=https://www.figma.com/design/xZwI610J55BigYvLkOOGV5/Findable-Contract?node-id=142-44
// source=src/contracts/cc/CriterionChip/criterionChip.tsx
// component=CriterionChip
import figma from "figma";

const instance = figma.selectedInstance;

const label = instance.getString("label");
// `state` is left out: focused only shows the focus ring a removable chip draws on keyboard focus.

const template = {
  example: figma.code`<CriterionChip label="${label}" onClick={onClick} onDelete={onDelete} />`,
  id: "cc-CriterionChip",
  imports: [
    'import { CriterionChip } from "@databiosphere/findable-ui/lib/contracts/cc/CriterionChip/criterionChip";',
  ],
  metadata: { nestable: true },
};

export default template;
