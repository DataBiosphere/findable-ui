// url=https://www.figma.com/design/xZwI610J55BigYvLkOOGV5/Findable-Contract?node-id=154-56
// source=src/contracts/cc/FilterChip/filterChip.tsx
// component=FilterChip
import figma from "figma";

const instance = figma.selectedInstance;

const label = instance.getString("label");
// `applied` is the default, so it adds no `status` prop.
const status = instance.getEnum("status", {
  applied: "",
  fixed: "FILTER_CHIP_STATUS.FIXED",
  "not applied": "FILTER_CHIP_STATUS.NOT_APPLIED",
});
// `state` is left out: hover and pressed draw as enabled, and focused only shows the focus ring and darker background a
// removable chip draws on keyboard focus.

const imports = [
  'import { FilterChip } from "@databiosphere/findable-ui/lib/contracts/cc/FilterChip/filterChip";',
];
if (status) {
  imports.push(
    'import { FILTER_CHIP_STATUS } from "@databiosphere/findable-ui/lib/contracts/cc/FilterChip/constants";',
  );
}

// A fixed chip has no remove action, so it takes no `onClick` or `onDelete`.
const removeProps =
  status === "FILTER_CHIP_STATUS.FIXED"
    ? ""
    : " onClick={onClick} onDelete={onDelete}";
const statusProp = status ? ` status={${status}}` : "";

const template = {
  example: figma.code`<FilterChip label="${label}"${removeProps}${statusProp} />`,
  id: "cc-FilterChip",
  imports,
  metadata: { nestable: true },
};

export default template;
