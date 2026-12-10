# Replacing one theme variant

findable-ui's theme styles some MUI components through variants: entries in a
`variants` array, each `{ props, style }`. MUI applies an entry's `style` when
a component's props match its `props`. For example, findable-ui's `MuiPaper`
has a variant that gives `<Paper variant="menu">` an 8px radius, a border and
a shadow.

This page shows how an app replaces one of findable-ui's variants and keeps
the rest.

## Why an app's `variants` replaces findable-ui's

`createAppTheme` merges an app's theme options into findable-ui's theme with
`deepmerge` from `@mui/utils`. `deepmerge` merges objects key by key, but it
replaces arrays. So when an app sets `variants` for a component, its array
replaces findable-ui's array for that component, and every findable-ui variant
the app's array leaves out stops applying.

## How to replace one variant

findable-ui exports each component's variants twice:

- one named constant per variant, such as `VARIANT_PANEL` for Paper's
  `variant="panel"`;
- the component's whole list, such as `PAPER_VARIANTS`.

To replace one variant, spread the whole list into the app's `variants`, then
append the app's own entry with the same `props`:

```ts
import {
  PAPER_VARIANTS,
  VARIANT_PANEL,
} from "@databiosphere/findable-ui/lib/contracts/mui/Paper/theme";
import { createAppTheme } from "@databiosphere/findable-ui/lib/theme/theme";

const theme = createAppTheme({
  components: {
    MuiPaper: {
      styleOverrides: {
        root: {
          variants: [
            ...PAPER_VARIANTS,
            {
              props: VARIANT_PANEL.props,
              style: { borderColor: "#c4cdd5" },
            },
          ],
        },
      },
    },
  },
});
```

A later entry wins over an earlier one, so the appended entry overrides the
`style` properties it sets, and `VARIANT_PANEL`'s other properties still
apply. To drop a findable-ui variant instead, leave it out of the array:
`PAPER_VARIANTS.filter((variant) => variant !== VARIANT_PANEL)`.

An app can add its own variants the same way. brc-analytics' theme does this
for chips in `packages/shared/theme/components/muiChip.ts`: it sets
`variants: [...CHIP_VARIANTS, ...its own variants]`.

## The exported lists

Each list is set on the component's `styleOverrides.root.variants`, and each
module also exports the component's theme entry, `Mui<Component>`. Import
from `@databiosphere/findable-ui/lib/contracts/mui/<Component>/theme`:

| Component        | List                         |
| ---------------- | ---------------------------- |
| Alert            | `ALERT_VARIANTS`             |
| Button           | `BUTTON_VARIANTS`            |
| ButtonGroup      | `BUTTON_GROUP_VARIANTS`      |
| Checkbox         | `CHECKBOX_VARIANTS`          |
| Chip             | `CHIP_VARIANTS`              |
| CircularProgress | `CIRCULAR_PROGRESS_VARIANTS` |
| IconButton       | `ICON_BUTTON_VARIANTS`       |
| InputBase        | `INPUT_BASE_VARIANTS`        |
| OutlinedInput    | `OUTLINED_INPUT_VARIANTS`    |
| Paper            | `PAPER_VARIANTS`             |
| SvgIcon          | `SVG_ICON_VARIANTS`          |
| TableCell        | `TABLE_CELL_VARIANTS`        |
| ToggleButton     | `TOGGLE_BUTTON_VARIANTS`     |
| Typography       | `TYPOGRAPHY_VARIANTS`        |

`MuiInputBase`'s `styleOverrides.root` is a function of the theme, not an
object. An app that sets `styleOverrides.root` for `MuiInputBase` replaces
that function, so it has to write the whole root style, including
`variants: [...INPUT_BASE_VARIANTS, ...]`.
