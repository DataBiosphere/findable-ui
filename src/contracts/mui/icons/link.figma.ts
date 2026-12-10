// url=https://www.figma.com/design/xZwI610J55BigYvLkOOGV5/Findable-Contract?node-id=265-145
// source=@mui/icons-material/Link
// component=Link
import figma from "figma";

// Aliased because `Link` clashes with `@mui/material`'s `Link` and `next/link`, which files with links usually import.
const template = {
  example: figma.code`<LinkIcon />`,
  id: "mui-icons-Link",
  imports: ['import { Link as LinkIcon } from "@mui/icons-material";'],
  metadata: { nestable: true },
};

export default template;
