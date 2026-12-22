# Changelog

## [68.0.0](https://github.com/DataBiosphere/findable-ui/compare/v67.0.1...v68.0.0) (2026-12-22)


### ⚠ BREAKING CHANGES

* show fixed column filters in the filter panel, and conflicting values as not applied ([#1475](https://github.com/DataBiosphere/findable-ui/issues/1475))
* a table that calls `useVirtualization` without registering and enabling the `VIRTUALIZATION` feature renders every row; `useVirtualization` no longer takes `pageScroll` and its `virtualizer` can be `undefined`; `Table` and `TableCreator` no longer take `pageScroll`. See docs/upgrade/68.md.
* the research toggle no longer wraps itself in `StyledBox`; an app that renders it, such as a copy of `Assistant`, wraps it in `StyledBox` itself. The explore toggle moved from `views/ExploreView/entityList/filters/components/ToggleButtonGroup` to `views/ExploreView/ui/slots/ToggleButtonGroup`. See docs/upgrade/68.md.
* a data dictionary row no longer expands. A data dictionary cell reads `row.getIsDisclosed()` in place of `row.getIsExpanded()`, and `EXPANDED_OPTIONS` from `components/DataDictionary/components/Table/options/expanded/constants` is removed. See `docs/upgrade/68.md`.
* "Download TSV" shows below `sm` on every table with downloads enabled, including explore pages. `tableDownload.styles` and its `StyledButton` are removed. See docs/upgrade/68.md.

### Features

* let apps place the explore Search/Research toggle in `entityViewSlot` ([#1467](https://github.com/DataBiosphere/findable-ui/issues/1467)) ([e9b3244](https://github.com/DataBiosphere/findable-ui/commit/e9b3244c8404b5e09ed4e14a74bc758bbfffa875))
* open a data dictionary row by disclosure, or by preview when the app turns preview on ([#1466](https://github.com/DataBiosphere/findable-ui/issues/1466)) ([#1468](https://github.com/DataBiosphere/findable-ui/issues/1468)) ([833de5f](https://github.com/DataBiosphere/findable-ui/commit/833de5fd621eec258c51b1f44194758e61531980))
* show fixed column filters in the filter panel, and conflicting values as not applied ([#1475](https://github.com/DataBiosphere/findable-ui/issues/1475)) ([a9938ea](https://github.com/DataBiosphere/findable-ui/commit/a9938ea47be2816e7622c8596ab669d273679991))
* show the `TableDownload` button at every width, with a class name apps can hide it by ([#1464](https://github.com/DataBiosphere/findable-ui/issues/1464)) ([bbdb721](https://github.com/DataBiosphere/findable-ui/commit/bbdb7216e60ce4f0153543b33faa8c382fcc3d7a))
* virtualize a table's rows only when it registers the `VIRTUALIZATION` feature ([#1469](https://github.com/DataBiosphere/findable-ui/issues/1469)) ([1c263a3](https://github.com/DataBiosphere/findable-ui/commit/1c263a3bc685fb93592ec4108db548126f291be3))


### Bug Fixes

* keep a phone table inside the screen when a pinned cell holds a chip wider than the row ([#1462](https://github.com/DataBiosphere/findable-ui/issues/1462)) ([#1465](https://github.com/DataBiosphere/findable-ui/issues/1465)) ([ced596e](https://github.com/DataBiosphere/findable-ui/commit/ced596e40df7880bf351d2e7d8dd7282bc12708c))

## [67.0.1](https://github.com/DataBiosphere/findable-ui/compare/v67.0.0...v67.0.1) (2026-12-20)


### Bug Fixes

* keep a header link's configured `selectedPatterns` alongside the patterns built from its URL ([#1461](https://github.com/DataBiosphere/findable-ui/issues/1461)) ([f7570ce](https://github.com/DataBiosphere/findable-ui/commit/f7570cee9e6f0cd32cbd815f6fdb9658c286b44b))

## [67.0.0](https://github.com/DataBiosphere/findable-ui/compare/v66.0.0...v67.0.0) (2026-12-18)


### ⚠ BREAKING CHANGES

* the cards open and close through `rowDisclosure` in place of `expanded`. A table that renders the cards without `ROW_DISCLOSURE` fails with an error. With `enableRowDisclosure` set to `false`, every card stays closed and its toggle is disabled. `useCollapsableRows` and `isCollapsableRowDisabled` are removed. An app that renders `TableBody` with its own table adds `ROW_DISCLOSURE` to that table's `_features`, and a cell that shows more when its row is expanded also checks `row.getIsDisclosed()`. See `docs/upgrade/67.md`.
* `useTableOptions` and its option hooks, `CORE_OPTIONS`, `resolveUpdater` and the `TableCreator` `ROW_SELECTION_OPTIONS` are removed, and the expanded, grouping, sorting and visibility option constants move from `components/TableCreator/options` to `components/Table/featureOptions`. See `docs/upgrade/67.md`.
* `ui.enableSummary`, `SiteConfig.summaryConfig`, `SummaryConfig`, `useSummary` and `EntityService.fetchSummary` are removed. An entity shows the summary by placing `<Summary apiPath="index/summary" mapResponse={...} />` in `ui.slots.summarySlot`, and the app renders a `QueryClientProvider`. `useEntityService` requires an entity list type, and `useFetchEntity` requires its detail view props. See `docs/upgrade/67.md`.

### Features

* keep whether each card is open in a `rowDisclosure` table state, not `expanded` ([#1454](https://github.com/DataBiosphere/findable-ui/issues/1454)) ([#1455](https://github.com/DataBiosphere/findable-ui/issues/1455)) ([eb6d457](https://github.com/DataBiosphere/findable-ui/commit/eb6d4578103e58e5935d3419e4507fea03467004))
* move the summary to a `summarySlot` that fetches it with TanStack Query ([#1446](https://github.com/DataBiosphere/findable-ui/issues/1446)) ([8a5fdcc](https://github.com/DataBiosphere/findable-ui/commit/8a5fdcca94b20a6a43ce15eb6e12e84b2ac14f6d))


### Bug Fixes

* hold each entity's expanded rows in explore state, so they don't carry over on a switch [#1151](https://github.com/DataBiosphere/findable-ui/issues/1151) ([#1453](https://github.com/DataBiosphere/findable-ui/issues/1453)) ([8709848](https://github.com/DataBiosphere/findable-ui/commit/87098486fcef1d38bcbf35c4b0ae489a4a6ab04b))
* keep the explore view mounted on an entity switch, with one table that resets to the entity ([#1451](https://github.com/DataBiosphere/findable-ui/issues/1451)) ([999e56a](https://github.com/DataBiosphere/findable-ui/commit/999e56affd13c35ccbdf2df640bd8a5d22d80645))

## [66.0.0](https://github.com/DataBiosphere/findable-ui/compare/v65.0.0...v66.0.0) (2026-12-16)


### ⚠ BREAKING CHANGES

* an app with an entity list in `SS_FETCH_SS_FILTERING` or `SS_FETCH_CS_FILTERING` must render a `QueryClientProvider`. See `docs/upgrade/66.md`.
* `useTable` (`components/Index/table/hook`) and its types are removed. `Index` requires a `table` prop and no longer provides `EntityViewContext`. See `docs/upgrade/66.md`.

### Features

* add `apiRequestParams` to the entity config, to add fixed filters to its list request ([#1432](https://github.com/DataBiosphere/findable-ui/issues/1432)) ([7bb81aa](https://github.com/DataBiosphere/findable-ui/commit/7bb81aa0574942e34892bddfae844e0fba8c160e)), closes [#1430](https://github.com/DataBiosphere/findable-ui/issues/1430)
* add an `excludeFromTabs` flag that leaves an entity out of the entity list tabs ([#1444](https://github.com/DataBiosphere/findable-ui/issues/1444)) ([dbf49af](https://github.com/DataBiosphere/findable-ui/commit/dbf49af365a433c4753623142edba29e98b60b7a)), closes [#1431](https://github.com/DataBiosphere/findable-ui/issues/1431)
* give each entity its own index table, chosen by explore mode ([#1426](https://github.com/DataBiosphere/findable-ui/issues/1426)) ([1522ad9](https://github.com/DataBiosphere/findable-ui/commit/1522ad9ee1abb7abc5119b578a601e544a466dbb))
* use the app's TanStack Query client for the entity list queries ([#1435](https://github.com/DataBiosphere/findable-ui/issues/1435)) ([9dd6c02](https://github.com/DataBiosphere/findable-ui/commit/9dd6c02156318bcf112aed282211df9eb9c45c5a))


### Bug Fixes

* check `getQueryCallbackUrl`'s same-origin rule with URL resolution, not a string prefix ([#1434](https://github.com/DataBiosphere/findable-ui/issues/1434)) ([dd7d99d](https://github.com/DataBiosphere/findable-ui/commit/dd7d99d91a517d01ea6e7f8fa7a4318eede3a25f)), closes [#1433](https://github.com/DataBiosphere/findable-ui/issues/1433)

## [65.0.0](https://github.com/DataBiosphere/findable-ui/compare/v64.0.0...v65.0.0) (2026-12-12)


### ⚠ BREAKING CHANGES

* delete the `Stack` wrapper, and default `KeyValuePairs` rows to `KeyValueElType` ([#1401](https://github.com/DataBiosphere/findable-ui/issues/1401)) (#1420)
* `useQuery` sends `chat_submitted` for each query a `QueryContext` provider accepts. An app whose provider calls `track(EVENT_NAME.CHAT_SUBMITTED)` in its `onSubmit` must remove that call, or each query is counted twice. Keep calls on paths that don't go through `useQuery().onSubmit`. See `docs/upgrade/65.md`.
* `@databiosphere/findable-ui/lib/components/common/Grid/grid` (`Grid`, `GridProps`) and `@databiosphere/findable-ui/lib/components/common/Grid/components/GridItem/gridItem` (`GridItem`, `GridItemProps`) are removed. Use MUI's `Box` with `sx`.
* `MuiAlert` and `MuiButtonGroup` moved from `lib/theme/components/muiAlert` and `lib/theme/components/muiButtonGroup` to `lib/contracts/mui/Alert/theme` and `lib/contracts/mui/ButtonGroup/theme`. The variants of `MuiCheckbox`, `MuiCircularProgress`, `MuiIconButton`, `MuiPaper` and `MuiSvgIcon` moved from `variants` to `styleOverrides.root.variants`, which changes how an app's theme overrides for those components combine with them. See `docs/upgrade/65.md`.
* upgrade to MUI 9 (`@mui/material` and `@mui/icons-material`) ([#1392](https://github.com/DataBiosphere/findable-ui/issues/1392)) (#1398)
* tell screen readers that a column filter tag removes its filter ([#1359](https://github.com/DataBiosphere/findable-ui/issues/1359)) (#1377)

### Features

* add `.fui-nowrap` to keep a tooltip or toggletip's ⓘ with the word before it ([#1396](https://github.com/DataBiosphere/findable-ui/issues/1396)) ([#1406](https://github.com/DataBiosphere/findable-ui/issues/1406)) ([4673cba](https://github.com/DataBiosphere/findable-ui/commit/4673cbabfe74f9bbe0932feb9d3b7d64d410eb78))
* add 36 MUI icons to Findable-Contract with Code Connect ([#1391](https://github.com/DataBiosphere/findable-ui/issues/1391)) ([#1408](https://github.com/DataBiosphere/findable-ui/issues/1408)) ([7cd9ffe](https://github.com/DataBiosphere/findable-ui/commit/7cd9ffe144a20ac049bd81520b0c60303e4024f7))
* delete the `Grid` and `GridItem` wrappers, and use MUI's `Box` instead ([#1400](https://github.com/DataBiosphere/findable-ui/issues/1400)) ([#1410](https://github.com/DataBiosphere/findable-ui/issues/1410)) ([e6c0480](https://github.com/DataBiosphere/findable-ui/commit/e6c04806d341b20080cecd0aac37aeee10696b49))
* delete the `Stack` wrapper, and default `KeyValuePairs` rows to `KeyValueElType` ([#1401](https://github.com/DataBiosphere/findable-ui/issues/1401)) ([#1420](https://github.com/DataBiosphere/findable-ui/issues/1420)) ([e8e8ea1](https://github.com/DataBiosphere/findable-ui/commit/e8e8ea1bc21495c9febee06a1fa14e7c743d516d))
* export each theme variant and move 11 theme components to `lib/contracts/mui` ([#1397](https://github.com/DataBiosphere/findable-ui/issues/1397)) ([#1411](https://github.com/DataBiosphere/findable-ui/issues/1411)) ([46eb3d9](https://github.com/DataBiosphere/findable-ui/commit/46eb3d95ffecab82ec87b6f7b3e1cb2187a26edd))
* send `chat_submitted` from `useQuery`, whichever provider supplies `QueryContext` ([#1417](https://github.com/DataBiosphere/findable-ui/issues/1417)) ([#1418](https://github.com/DataBiosphere/findable-ui/issues/1418)) ([a9ef637](https://github.com/DataBiosphere/findable-ui/commit/a9ef63762c6d4ae2eb11f440b74e82f23a6df194))
* ship an upgrade guide for each major release in the package, starting with 65 ([#1388](https://github.com/DataBiosphere/findable-ui/issues/1388)) ([#1402](https://github.com/DataBiosphere/findable-ui/issues/1402)) ([7956ed9](https://github.com/DataBiosphere/findable-ui/commit/7956ed964822939f930d12b14342aa9e13ff5582))
* support Node 26 alongside Node 22 by widening `engines` to `>=22.13.0 <27` ([#1413](https://github.com/DataBiosphere/findable-ui/issues/1413)) ([#1415](https://github.com/DataBiosphere/findable-ui/issues/1415)) ([937dbd9](https://github.com/DataBiosphere/findable-ui/commit/937dbd90f2f273bc68cff45af518203116e53415))
* upgrade to MUI 9 (`@mui/material` and `@mui/icons-material`) ([#1392](https://github.com/DataBiosphere/findable-ui/issues/1392)) ([#1398](https://github.com/DataBiosphere/findable-ui/issues/1398)) ([520f3a0](https://github.com/DataBiosphere/findable-ui/commit/520f3a016c3c926774c31940354561ce155861c1))


### Bug Fixes

* give file location rejections a message, so the error boundary is not empty ([#1020](https://github.com/DataBiosphere/findable-ui/issues/1020)) ([#1404](https://github.com/DataBiosphere/findable-ui/issues/1404)) ([71fc9c4](https://github.com/DataBiosphere/findable-ui/commit/71fc9c477087b3f118e0b3bc3ef5c5eac280fcef))
* keep keyboard focus in place when a filter tag is removed ([#1378](https://github.com/DataBiosphere/findable-ui/issues/1378)) ([#1387](https://github.com/DataBiosphere/findable-ui/issues/1387)) ([ab3f948](https://github.com/DataBiosphere/findable-ui/commit/ab3f948491a0160f708b96eb5eab735375d99c9c))
* let contained and outlined buttons fit their label, without MUI's 64px minimum width ([#1390](https://github.com/DataBiosphere/findable-ui/issues/1390)) ([57e9bf0](https://github.com/DataBiosphere/findable-ui/commit/57e9bf0689aa861fdf3ec31286f5d37705d0b494))
* let every button fit its label, without MUI's 64px minimum width ([#1390](https://github.com/DataBiosphere/findable-ui/issues/1390)) ([#1394](https://github.com/DataBiosphere/findable-ui/issues/1394)) ([57e9bf0](https://github.com/DataBiosphere/findable-ui/commit/57e9bf0689aa861fdf3ec31286f5d37705d0b494))
* show the copy confirmation only when copying succeeds ([#1350](https://github.com/DataBiosphere/findable-ui/issues/1350)) ([#1383](https://github.com/DataBiosphere/findable-ui/issues/1383)) ([37a185a](https://github.com/DataBiosphere/findable-ui/commit/37a185a98918a5b0abd319e2df14925ac61148e3))
* tell screen readers that a column filter tag removes its filter ([#1359](https://github.com/DataBiosphere/findable-ui/issues/1359)) ([#1377](https://github.com/DataBiosphere/findable-ui/issues/1377)) ([30fcab1](https://github.com/DataBiosphere/findable-ui/commit/30fcab17f5ba602743fb91cf84abe9215f46aa8e))


### Chores

* **deps-dev:** override Storybook's docgen plugin to 0.9.1 to drop vulnerable `glob` 13 ([#1379](https://github.com/DataBiosphere/findable-ui/issues/1379)) ([#1384](https://github.com/DataBiosphere/findable-ui/issues/1384)) ([e8b4890](https://github.com/DataBiosphere/findable-ui/commit/e8b48906ed8300c27a2c9c8b03e835e9a0fbcd91))
* **deps-dev:** remove the `@ts-morph/common` `minimatch` override with `@figma/code-connect` 2.2.0 ([#1421](https://github.com/DataBiosphere/findable-ui/issues/1421)) ([9f3e07b](https://github.com/DataBiosphere/findable-ui/commit/9f3e07bb7fbb7b08580444dab1aeedd70b5d9d98)), closes [#1344](https://github.com/DataBiosphere/findable-ui/issues/1344)
* **deps-dev:** upgrade Storybook to 11 and remove the `@storybook/react-vite@^10` docgen override ([#1423](https://github.com/DataBiosphere/findable-ui/issues/1423)) ([c2504d6](https://github.com/DataBiosphere/findable-ui/commit/c2504d6107c4f63946035440d70523c12b5ae6f1)), closes [#1422](https://github.com/DataBiosphere/findable-ui/issues/1422)
* **deps:** bump minimatch from 11.0.9 to 11.0.12 ([#1393](https://github.com/DataBiosphere/findable-ui/issues/1393)) ([0810463](https://github.com/DataBiosphere/findable-ui/commit/08104633a34f61bde773919ac217ed2679aa208f))


### Documentation

* remove the README's Next.js 15 to 16 migration checklist, and point to `docs/upgrade/` ([#1407](https://github.com/DataBiosphere/findable-ui/issues/1407)) ([3c0bfb5](https://github.com/DataBiosphere/findable-ui/commit/3c0bfb5eb393aaba9c75bf3590445ddb3d059a8c))


### Code Refactoring

* replace the 42 `mui/icons` Code Connect templates with one batch template ([#1409](https://github.com/DataBiosphere/findable-ui/issues/1409)) ([#1416](https://github.com/DataBiosphere/findable-ui/issues/1416)) ([a6059bc](https://github.com/DataBiosphere/findable-ui/commit/a6059bcdf7c4a5d27f054b4307848099b4931176))


### Tests

* fix the flaky `figureLightbox` test that opens a lightbox outside a provider ([#1386](https://github.com/DataBiosphere/findable-ui/issues/1386)) ([#1395](https://github.com/DataBiosphere/findable-ui/issues/1395)) ([b1dfcdb](https://github.com/DataBiosphere/findable-ui/commit/b1dfcdb56225360c0dfa79864639da152280a49b))

## [64.0.0](https://github.com/DataBiosphere/findable-ui/compare/v63.0.0...v64.0.0) (2026-12-03)


### ⚠ BREAKING CHANGES

* the `filterTag` `Chip` variant is removed: `filterTag` in `ChipPropsVariantOverrides`, the theme's `FILTER_TAG` variant (and its `CHIP_VARIANTS` entry), and the deprecated `CHIP_PROPS.VARIANT.FILTER_TAG`. Use `FilterChip`. `FilterTagProps` moves from `FilterTag/filterTag` to `FilterTag/types`. A filter tag's accessible name, and its label's text content, now start with "Remove filter: ".
* the `ntag` `Chip` variant is removed: `ntag` in `ChipPropsVariantOverrides`, the theme's `N_TAG` variant (and its `CHIP_VARIANTS` entry), and the deprecated `CHIP_PROPS.VARIANT.N_TAG`. Use `NTagChip`.
* `StatusBadge` and `STATUS_BADGE_COLOR` are removed; use `StatusChip`. `CHIP_PROPS.VARIANT.STATUS`, `status` in `ChipPropsVariantOverrides`, and the theme's `STATUS` and `STATUS_DEFAULT` variants (and their `CHIP_VARIANTS` entries) are removed. The deprecated `CHIP_PROPS`'s `COLOR`, `SIZE` and `VARIANT` are typed as their literal values, so a key that doesn't exist, such as `VARIANT.DEFAULT`, no longer compiles. `IdentityChipProps` takes only `className`, `label`, `tabIndex`, a `StatusChipColor` `color` and a tooltip slot; `IdentityChipSlotProps` has only `tooltip`. `AccessibilityBadge`'s `badgeProps` takes only `StatusChip`'s `color`, now required, and `label`.
* `DownloadIcon` and `GoogleIcon` are removed from their `CustomIcon` paths; names and props are unchanged. Replace `@databiosphere/findable-ui/lib/components/common/CustomIcon/components/DownloadIcon/downloadIcon` with `@databiosphere/findable-ui/lib/contracts/cc/icons/DownloadIcon/downloadIcon`, and `@databiosphere/findable-ui/lib/components/common/CustomIcon/components/GoogleIcon/googleIcon` with `@databiosphere/findable-ui/lib/contracts/cc/icons/GoogleIcon/googleIcon`.
* `CHIP_VARIANTS` is now `(ChipStateVariant | ChipVariant)[]`. `DELETABLE` and `DELETABLE_OUTLINED` match with a callback on MUI's owner state, so code that reads an entry's `props` as prop values must first check that `props` isn't a function. `ChipVariant` is unchanged.
* `ErrorIcon`, `InProgressIcon` and `SuccessIcon` are removed from their `CustomIcon` paths; names and props are unchanged. Replace `@databiosphere/findable-ui/lib/components/common/CustomIcon/components/ErrorIcon/errorIcon` with `@databiosphere/findable-ui/lib/contracts/cc/icons/ErrorIcon/errorIcon`, @databiosphere/findable-ui/lib/components/common/CustomIcon/components/InProgressIcon/inProgressIcon with `@databiosphere/findable-ui/lib/contracts/cc/icons/InProgressIcon/inProgressIcon`, and `@databiosphere/findable-ui/lib/components/common/CustomIcon/components/SuccessIcon/successIcon` with `@databiosphere/findable-ui/lib/contracts/cc/icons/SuccessIcon/successIcon`.
* `ColumnFilterTagProps` no longer extends MUI `ChipProps`; it takes only `className` and `column`. The `ColumnFilterTag` folder's `columnFilterTag.styles.js` (`StyledChip`) and `constants.js` (`CHIP_PROPS`, `SVG_ICON_PROPS`) are removed. Draw a removable chip with `CriterionChip` from `lib/contracts/cc/CriterionChip/criterionChip.js`.
* `StyledCategoryLabel` and its module, the `VariableSizeListItem` folder's `variableSizeListItem.styles.js`, are removed. Use `StyledVisuallyHidden` from `lib/components/common/VisuallyHidden/visuallyHidden.styles.js` instead.
* `src/theme/components/muiTableCell.ts` is removed; import `MuiTableCell` from `contracts/mui/TableCell/theme`. The theme now sets `SouthRounded` as every `TableSortLabel`'s default icon, so a sort label rendered outside findable-ui's `TableHead`, such as brc-analytics' Logan search table, shows it instead of MUI's `ArrowDownward`.
* `LinkCell`, `ChipCell`, `CodeCell` and the DataDictionary `BasicCell` drop their leading row type parameter, so an explicit `LinkCell<Row, Value>` becomes `LinkCell<Value>`, and `ComponentProps<typeof Cell>` no longer includes `cell`, `column`, `row`, `table` or `renderValue`.
* findable-ui's chip variants move from `MuiChip.variants` to `MuiChip.styleOverrides.root.variants`. An app that sets its own `styleOverrides.root.variants` replaces findable-ui's list, so it must spread `CHIP_VARIANTS` from `contracts/mui/Chip/theme` first.
* the `next` peer dependency is now `^16.4.5` (was `^16`) and the optional `next-auth` peer dependency is now `^4.24.15` (was `^4.24.13`).

### Features

* add `cc/CriterionChip` to Findable-Contract and draw `ColumnFilterTag` with it ([#1298](https://github.com/DataBiosphere/findable-ui/issues/1298)) ([#1353](https://github.com/DataBiosphere/findable-ui/issues/1353)) ([ab0bf48](https://github.com/DataBiosphere/findable-ui/commit/ab0bf4831440425c7e520b69a9bdd82cb22c2453))
* add `cc/FilterChip` to Findable-Contract and connect it to a new `FilterChip` ([#1368](https://github.com/DataBiosphere/findable-ui/issues/1368)) ([#1370](https://github.com/DataBiosphere/findable-ui/issues/1370)) ([582f2cc](https://github.com/DataBiosphere/findable-ui/commit/582f2cc49b5f35ec587575c1f4009b02ed717a64))
* add `IconStatusChip` and a `caution` chip colour, with status icons in `cc/icons` ([#1297](https://github.com/DataBiosphere/findable-ui/issues/1297)) ([#1327](https://github.com/DataBiosphere/findable-ui/issues/1327)) ([ea339a7](https://github.com/DataBiosphere/findable-ui/commit/ea339a75307b226548138b040e1d52e30e443961))
* add `mui/Chip` to the Findable-Contract library and connect it to MUI `Chip` ([#1274](https://github.com/DataBiosphere/findable-ui/issues/1274)) ([#1287](https://github.com/DataBiosphere/findable-ui/issues/1287)) ([f587c05](https://github.com/DataBiosphere/findable-ui/commit/f587c05e4c6f6aeb34848f17945184402ab464d0))
* add `mui/TableCell` and `mui/TableSortLabel` to Findable-Contract with Code Connect ([#1275](https://github.com/DataBiosphere/findable-ui/issues/1275)) ([#1332](https://github.com/DataBiosphere/findable-ui/issues/1332)) ([d8be76d](https://github.com/DataBiosphere/findable-ui/commit/d8be76dca1f50cd455fcf9bb62e599967819e8da))
* add `NTagChip` and connect it to the Findable-Contract `cc/NTagChip` ([#1280](https://github.com/DataBiosphere/findable-ui/issues/1280)) ([#1282](https://github.com/DataBiosphere/findable-ui/issues/1282)) ([0c257fb](https://github.com/DataBiosphere/findable-ui/commit/0c257fb04ec91256f5c59c62d95dc912c6932509))
* add `StatusChip` and connect it to the Findable-Contract `cc/StatusChip` ([#1273](https://github.com/DataBiosphere/findable-ui/issues/1273)) ([#1279](https://github.com/DataBiosphere/findable-ui/issues/1279)) ([491c191](https://github.com/DataBiosphere/findable-ui/commit/491c191aeab6f72c6e8b1ec027609f50e37dff90))
* allow `copy-to-clipboard` 4 as a peer dependency ([#1335](https://github.com/DataBiosphere/findable-ui/issues/1335)) ([#1351](https://github.com/DataBiosphere/findable-ui/issues/1351)) ([7408189](https://github.com/DataBiosphere/findable-ui/commit/740818993410f254f81a7801907ebe64fa1ddcc0))
* announce the sorted column with `aria-sort` on `TableHead`'s sorted head cell ([#1341](https://github.com/DataBiosphere/findable-ui/issues/1341)) ([#1354](https://github.com/DataBiosphere/findable-ui/issues/1354)) ([63c2bb8](https://github.com/DataBiosphere/findable-ui/commit/63c2bb86756d4aaf2e92b57875b653be9b79b3e2))
* make `NTagCell`'s count tag focusable so keyboard users can read its tooltip ([#1285](https://github.com/DataBiosphere/findable-ui/issues/1285)) ([#1331](https://github.com/DataBiosphere/findable-ui/issues/1331)) ([6be5608](https://github.com/DataBiosphere/findable-ui/commit/6be56084bdb8afa85a63ef98eebdb4d4dfb83e4c))
* remove the `filterTag` `Chip` variant once `FilterChip` draws the filter tag ([#1292](https://github.com/DataBiosphere/findable-ui/issues/1292)) ([#1376](https://github.com/DataBiosphere/findable-ui/issues/1376)) ([8a98e65](https://github.com/DataBiosphere/findable-ui/commit/8a98e65230b05e2bd169864e15426481a7f02b2f))
* remove the deprecated `ntag` `Chip` variant ([#1291](https://github.com/DataBiosphere/findable-ui/issues/1291)) ([#1375](https://github.com/DataBiosphere/findable-ui/issues/1375)) ([f23a075](https://github.com/DataBiosphere/findable-ui/commit/f23a075ffe044b94a786d2cc7a7eb4afd30edad3))
* render the explore list and catalog without a hydration mismatch ([#1262](https://github.com/DataBiosphere/findable-ui/issues/1262)) ([#1265](https://github.com/DataBiosphere/findable-ui/issues/1265)) ([ef9fa25](https://github.com/DataBiosphere/findable-ui/commit/ef9fa25565a19342d05f060fee45f43d5e73dff3))
* replace the `status` `Chip` variant and `StatusBadge` with `StatusChip` ([#1290](https://github.com/DataBiosphere/findable-ui/issues/1290)) ([#1373](https://github.com/DataBiosphere/findable-ui/issues/1373)) ([e00e566](https://github.com/DataBiosphere/findable-ui/commit/e00e5662a9f1f6e0a6da4a95d5d9a17dba1b2d92))


### Bug Fixes

* close an `analytics.js` toggletip when focus moves elsewhere after a click in Safari ([#1242](https://github.com/DataBiosphere/findable-ui/issues/1242)) ([#1269](https://github.com/DataBiosphere/findable-ui/issues/1269)) ([9195367](https://github.com/DataBiosphere/findable-ui/commit/919536782e7383c3e39e42b7b714762607a2c4ed))
* fit `mui/Chip`'s delete icon inside the chip, matching the filter tag ([#1296](https://github.com/DataBiosphere/findable-ui/issues/1296)) ([#1357](https://github.com/DataBiosphere/findable-ui/issues/1357)) ([a8c2f9e](https://github.com/DataBiosphere/findable-ui/commit/a8c2f9e100b9223b8b076197bcf3fd1328e5b1aa))
* inset the data dictionary's class descriptions on mobile to match their headings ([#1342](https://github.com/DataBiosphere/findable-ui/issues/1342)) ([#1355](https://github.com/DataBiosphere/findable-ui/issues/1355)) ([d484cf4](https://github.com/DataBiosphere/findable-ui/commit/d484cf4b0e5f3ae5cd82330577daa2dbd1990ef9))
* make the `pre-commit` hook's gitleaks check exit on its own and run it first ([#1380](https://github.com/DataBiosphere/findable-ui/issues/1380)) ([fbde8e5](https://github.com/DataBiosphere/findable-ui/commit/fbde8e5928473781a21351bcdcc035b49c5bc899))
* override `minimatch` 10 to 11.0.1 or later for GHSA-g3hv-75wg-m249 ([#1336](https://github.com/DataBiosphere/findable-ui/issues/1336)) ([#1345](https://github.com/DataBiosphere/findable-ui/issues/1345)) ([55e4f32](https://github.com/DataBiosphere/findable-ui/commit/55e4f3230b4d9f1abd4ce8162d6087a67ad44179))
* stop `useUpdateURLParams`'s late replace overwriting history, and keep the URL fragment ([#1271](https://github.com/DataBiosphere/findable-ui/issues/1271)) ([#1277](https://github.com/DataBiosphere/findable-ui/issues/1277)) ([39f6ea4](https://github.com/DataBiosphere/findable-ui/commit/39f6ea44352a82dc8afaa5b7310a998eaabe9aeb))
* stop showing the filter labels' data dictionary tooltip in the mobile filter drawer ([#1343](https://github.com/DataBiosphere/findable-ui/issues/1343)) ([#1352](https://github.com/DataBiosphere/findable-ui/issues/1352)) ([2affe83](https://github.com/DataBiosphere/findable-ui/commit/2affe83d64e8547241162d2f79aed5f22bfa7380))
* type `LinkCell` and other value-only cells by `getValue` so view builders need no cast ([#1117](https://github.com/DataBiosphere/findable-ui/issues/1117)) ([#1328](https://github.com/DataBiosphere/findable-ui/issues/1328)) ([5184c80](https://github.com/DataBiosphere/findable-ui/commit/5184c80814e865ba45f43f6d8bba163f00001c75))
* update the development dependencies that Dependabot reports advisories against ([#1268](https://github.com/DataBiosphere/findable-ui/issues/1268)) ([#1270](https://github.com/DataBiosphere/findable-ui/issues/1270)) ([0cbeb1a](https://github.com/DataBiosphere/findable-ui/commit/0cbeb1af6b6e968ba9a6db6e523dff7bca3a4b2d))
* use the dynamic viewport height (dvh) for pinned regions sized to the window ([#1177](https://github.com/DataBiosphere/findable-ui/issues/1177)) ([#1330](https://github.com/DataBiosphere/findable-ui/issues/1330)) ([36cfe65](https://github.com/DataBiosphere/findable-ui/commit/36cfe6556db7ede1b45313f2af2d959172a10a0c))


### Chores

* **deps-dev:** bump @eslint-community/eslint-plugin-eslint-comments ([65ac039](https://github.com/DataBiosphere/findable-ui/commit/65ac039930d904ebdf53c843a2d812fbcf0a99f7))
* **deps-dev:** bump @eslint-community/eslint-plugin-eslint-comments from 4.7.1 to 4.8.1 ([#1314](https://github.com/DataBiosphere/findable-ui/issues/1314)) ([65ac039](https://github.com/DataBiosphere/findable-ui/commit/65ac039930d904ebdf53c843a2d812fbcf0a99f7))
* **deps-dev:** bump @eslint/eslintrc from 3.3.5 to 3.3.7 ([#1300](https://github.com/DataBiosphere/findable-ui/issues/1300)) ([b6cdbea](https://github.com/DataBiosphere/findable-ui/commit/b6cdbea30d21d6e57a94f168a8f70b12229bc78b))
* **deps-dev:** bump @observablehq/plot from 0.6.17 to 0.6.19 ([#1302](https://github.com/DataBiosphere/findable-ui/issues/1302)) ([26019c8](https://github.com/DataBiosphere/findable-ui/commit/26019c829c1d3cc31b3b39b5f47b7a354b030943))
* **deps-dev:** bump @testing-library/react from 16.3.1 to 16.3.3 ([#1315](https://github.com/DataBiosphere/findable-ui/issues/1315)) ([211ca1a](https://github.com/DataBiosphere/findable-ui/commit/211ca1acfed407ae9b8495227def6ada976ab04d))
* **deps-dev:** bump @types/react-dom from 19.2.3 to 19.3.0 ([#1306](https://github.com/DataBiosphere/findable-ui/issues/1306)) ([de6c04f](https://github.com/DataBiosphere/findable-ui/commit/de6c04ffcb495c98f34d148bbdc72f927bd59ee6))
* **deps-dev:** bump axe-core from 4.11.0 to 4.14.1 ([#1318](https://github.com/DataBiosphere/findable-ui/issues/1318)) ([692b8f3](https://github.com/DataBiosphere/findable-ui/commit/692b8f33a909fa561d0ba09d5393e07aeea550fb))
* **deps-dev:** bump cross-spawn from 7.0.6 to 7.1.2 ([#1374](https://github.com/DataBiosphere/findable-ui/issues/1374)) ([30a04e2](https://github.com/DataBiosphere/findable-ui/commit/30a04e2aa81052507b83e9f970388b66d0d5eb8e))
* **deps-dev:** bump diff-cover from 11.0.1 to 11.0.4 ([#1299](https://github.com/DataBiosphere/findable-ui/issues/1299)) ([0999983](https://github.com/DataBiosphere/findable-ui/commit/09999839e8b9379ff0aa9557ac99517d3264e715))
* **deps-dev:** bump eslint-plugin-prettier from 5.5.4 to 5.5.7 ([#1320](https://github.com/DataBiosphere/findable-ui/issues/1320)) ([9a9de52](https://github.com/DataBiosphere/findable-ui/commit/9a9de520e2bd84ca2b47bcb81aa548863655e774))
* **deps-dev:** bump prettier from 3.9.5 to 3.10.1 ([#1311](https://github.com/DataBiosphere/findable-ui/issues/1311)) ([478a882](https://github.com/DataBiosphere/findable-ui/commit/478a8821a84cf61411c2294c2abd9467c8687b20))
* **deps-dev:** bump yet-another-react-lightbox from 3.32.2 to 3.33.1 ([#1308](https://github.com/DataBiosphere/findable-ui/issues/1308)) ([f1324bc](https://github.com/DataBiosphere/findable-ui/commit/f1324bc63ea9762d72cd3a2fec9976f96c43799e))
* **deps:** bump the github-actions group across 1 directory with 3 updates ([#1286](https://github.com/DataBiosphere/findable-ui/issues/1286)) ([77cb4aa](https://github.com/DataBiosphere/findable-ui/commit/77cb4aab90e574d11e3a16fd7936f14e093a7a65))
* make the `pre-commit` hook's gitleaks check exit on its own and run it first ([#1380](https://github.com/DataBiosphere/findable-ui/issues/1380)) ([#1381](https://github.com/DataBiosphere/findable-ui/issues/1381)) ([fbde8e5](https://github.com/DataBiosphere/findable-ui/commit/fbde8e5928473781a21351bcdcc035b49c5bc899))
* remove the unused `backend/` FastAPI stub ([#1272](https://github.com/DataBiosphere/findable-ui/issues/1272)) ([#1276](https://github.com/DataBiosphere/findable-ui/issues/1276)) ([92e8808](https://github.com/DataBiosphere/findable-ui/commit/92e8808c90e93aa4c5dc891c9a0107a1c033ee0b))
* replace `forwardRef` with ref as a prop in `DataDictionary` layouts ([#1046](https://github.com/DataBiosphere/findable-ui/issues/1046)) ([#1356](https://github.com/DataBiosphere/findable-ui/issues/1356)) ([c63224d](https://github.com/DataBiosphere/findable-ui/commit/c63224d2c46dbc8271eb546bccb148ee0e8858f8))
* replace `forwardRef` with ref as a prop in `Socials` ([#1051](https://github.com/DataBiosphere/findable-ui/issues/1051)) ([#1363](https://github.com/DataBiosphere/findable-ui/issues/1363)) ([be8ead5](https://github.com/DataBiosphere/findable-ui/commit/be8ead59586e4caf46627f7ae7e01b146ea5b9aa))
* replace `forwardRef` with ref as a prop in select filter list items ([#1056](https://github.com/DataBiosphere/findable-ui/issues/1056)) ([#1360](https://github.com/DataBiosphere/findable-ui/issues/1360)) ([16b6f2a](https://github.com/DataBiosphere/findable-ui/commit/16b6f2a54bfaba2ef078a07306fd7533a02bfe9f))
* replace `forwardRef` with ref as a prop in the `SearchAllFilters` listbox ([#1055](https://github.com/DataBiosphere/findable-ui/issues/1055)) ([#1361](https://github.com/DataBiosphere/findable-ui/issues/1361)) ([2a3ddd2](https://github.com/DataBiosphere/findable-ui/commit/2a3ddd295240f4cf2f3e315f0542d1ffb77c5922))
* run gitleaks from the Husky pre-commit hook ([#1260](https://github.com/DataBiosphere/findable-ui/issues/1260)) ([#1372](https://github.com/DataBiosphere/findable-ui/issues/1372)) ([788f5dc](https://github.com/DataBiosphere/findable-ui/commit/788f5dcd868171bd3e49e7ab17443282cf7ffa6d))


### Code Refactoring

* move `DownloadIcon` and `GoogleIcon` to `cc/icons`, typed with `SvgIconProps` ([#1347](https://github.com/DataBiosphere/findable-ui/issues/1347)) ([#1349](https://github.com/DataBiosphere/findable-ui/issues/1349)) ([a2f5d8c](https://github.com/DataBiosphere/findable-ui/commit/a2f5d8c884b51afa5f6c60915cae69f6c352449f))
* remove the deprecated `ErrorIcon`, `InProgressIcon` and `SuccessIcon` ([#1333](https://github.com/DataBiosphere/findable-ui/issues/1333)) ([#1346](https://github.com/DataBiosphere/findable-ui/issues/1346)) ([9d06a09](https://github.com/DataBiosphere/findable-ui/commit/9d06a0932c716617394dd2f881b59efef6108003))
* share one visually hidden span between `IconStatusChip` and Search All Filters ([#1334](https://github.com/DataBiosphere/findable-ui/issues/1334)) ([#1348](https://github.com/DataBiosphere/findable-ui/issues/1348)) ([b5fa5dd](https://github.com/DataBiosphere/findable-ui/commit/b5fa5ddf51b4e1f50f6a9edc25f954dabfb80f2c))


### Tests

* fix the `mui/Chip` `ALL_COMBINATIONS` a11y check taking over 60 seconds in CI ([#1364](https://github.com/DataBiosphere/findable-ui/issues/1364)) ([#1369](https://github.com/DataBiosphere/findable-ui/issues/1369)) ([7ab594b](https://github.com/DataBiosphere/findable-ui/commit/7ab594b4e980953afa56daf768d5150bdedb1b9c))
* fix the flaky `dataDictionaryColumnFilters` test's unawaited `waitFor`s ([#1283](https://github.com/DataBiosphere/findable-ui/issues/1283)) ([#1329](https://github.com/DataBiosphere/findable-ui/issues/1329)) ([707a2cc](https://github.com/DataBiosphere/findable-ui/commit/707a2ccc5392cc86095ff3f61cc1544f405a4174))


### Continuous Integration

* analyze pull requests from forks with a CodeQL workflow ([#1278](https://github.com/DataBiosphere/findable-ui/issues/1278)) ([#1284](https://github.com/DataBiosphere/findable-ui/issues/1284)) ([1069a32](https://github.com/DataBiosphere/findable-ui/commit/1069a322b6f21ddee9ea61a3de59151e81049462))
* limit the `run-checks.yml` token to read access ([#1288](https://github.com/DataBiosphere/findable-ui/issues/1288)) ([#1289](https://github.com/DataBiosphere/findable-ui/issues/1289)) ([a22cc1b](https://github.com/DataBiosphere/findable-ui/commit/a22cc1bde76b15fa8c989f24f3c39ee3ff52b303))
* measure Jest coverage with floors and gate changed lines with diff-cover ([#1263](https://github.com/DataBiosphere/findable-ui/issues/1263)) ([2ab327d](https://github.com/DataBiosphere/findable-ui/commit/2ab327dedd5ea8489b3c5fdba6f88bbe3d8e8ec9))
* open monthly Dependabot updates for npm and uv, one per pull request ([#1294](https://github.com/DataBiosphere/findable-ui/issues/1294)) ([#1295](https://github.com/DataBiosphere/findable-ui/issues/1295)) ([09e86da](https://github.com/DataBiosphere/findable-ui/commit/09e86daba8a16e0a9e7d5d4bb8ccf1cd422c9a36))
* raise the Dependabot pull request limit to 100 ([#1337](https://github.com/DataBiosphere/findable-ui/issues/1337)) ([#1365](https://github.com/DataBiosphere/findable-ui/issues/1365)) ([5a99082](https://github.com/DataBiosphere/findable-ui/commit/5a99082c3ea0608f5ec5cda1d9976dbc5ec7786c))

## [63.0.0](https://github.com/DataBiosphere/findable-ui/compare/v62.0.0...v63.0.0) (2026-11-23)


### ⚠ BREAKING CHANGES

* `Button` with `variant="contained" color="secondary"` is no longer styled; use `variant="outlined" color="secondary"`, which is now the white bordered button. The presets `SECONDARY_CONTAINED`, `SECONDARY_LARGE_CONTAINED` and `SECONDARY_MEDIUM_CONTAINED` are renamed `SECONDARY_OUTLINED`, `SECONDARY_LARGE_OUTLINED` and `SECONDARY_MEDIUM_OUTLINED`. The presets move from `BUTTON_PROPS` in `components/common/Button/constants`, which is removed, to `BUTTON_PRESETS` in `contracts/mui/Button/presets`. The transparent `outlined` `secondary` style and `ButtonOutline` are removed; build a local styled button for dark backgrounds. A `<Button color="secondary" variant="outlined">`, which earlier release notes gave for the transparent outline button, now renders white with no compile error, so check each one.
* sites that use findable-ui's export pages or the `ManifestDownload`, `DownloadCurlCommand` or `ExportToTerra` export components must mount `ExploreListProvider` in `_app`, above `ExploreStateProvider`, passing `allowedLists` (from `getAllowedLists(config)` in `providers/exploreList/utils`) and `initialList` (the page's `entityListType`, defaulted in `_app` to the site's default entity route). `useUpdateURLCatalogParams` and `useUpdateURLSearchParams` are replaced by `useUpdateURLParams` (`hooks/useUpdateURLParams/hook`), which takes an optional filter state. `useURLFilterParams` moved to `hooks/useURLFilterParams/hook` and no longer returns `updateFilterQueryString`.
* `ExploreView`'s `data` is the explore page's entity array, not an Azul response: pass `data.hits`. The Azul-based `ExploreViewProps` in `views/ExploreView/exploreView` is removed; import `ExploreViewProps` from `views/ExploreView/types`. `buildStateSyncManagerContext` takes `(exploreState, entityListType)`.
* sites that use the `catalog` URL param must mount `CatalogProvider` in `_app`, inside `ConfigProvider` and above `SystemStatusProvider`. `ExploreState.catalogState`, `ExploreState.featureFlagState`, the `CatalogState` and `FeatureFlagState` types, `EXPLORE_URL_PARAMS.FEATURE_FLAG`, `getQueryState` and the `EntityState` in `exploreState/entities/types` are removed. `useURLFilterParams` no longer returns `decodedCatalogParam` or `decodedFeatureFlagParam`, `updateFilterQueryString` takes `(catalog, filterState)`, and `initReducerArguments` and `buildQuery` take fewer arguments.

### Features

* carry the explored entity in the URL as `?list=` in an `ExploreListProvider` ([#1247](https://github.com/DataBiosphere/findable-ui/issues/1247)) ([#1250](https://github.com/DataBiosphere/findable-ui/issues/1250)) ([e1535ac](https://github.com/DataBiosphere/findable-ui/commit/e1535acb69651c4670b9b0ad83228f045186ec06))
* connect findable-ui to the Findable-Contract Figma library with Code Connect ([#1252](https://github.com/DataBiosphere/findable-ui/issues/1252)) ([#1253](https://github.com/DataBiosphere/findable-ui/issues/1253)) ([c8f01d4](https://github.com/DataBiosphere/findable-ui/commit/c8f01d45ea0e587bfd8cff81b361f1fc0a80484b))
* move the catalog into a `CatalogProvider` and remove `featureFlagState` ([#1211](https://github.com/DataBiosphere/findable-ui/issues/1211)) ([#1243](https://github.com/DataBiosphere/findable-ui/issues/1243)) ([a1fd0b5](https://github.com/DataBiosphere/findable-ui/commit/a1fd0b5bba21acfba1ba0c875c79a478ce875f48))


### Code Refactoring

* replace the Azul-shaped `ExploreViewProps` with the generic explore view props ([#1217](https://github.com/DataBiosphere/findable-ui/issues/1217)) ([#1246](https://github.com/DataBiosphere/findable-ui/issues/1246)) ([150763a](https://github.com/DataBiosphere/findable-ui/commit/150763a14148b664dbb04872aae647cadbecaf8a))

## [62.0.0](https://github.com/DataBiosphere/findable-ui/compare/v61.0.0...v62.0.0) (2026-11-18)


### ⚠ BREAKING CHANGES

* `closeAndRestoreFocus` is no longer exported from `lib/components/Filter/common/focus`. Import it from `lib/utils/focus`.
* `ExportToTerraFormProps` no longer has `setFileManifestFormat` and `ManifestDownloadEntityProps` no longer has `manifestDownloadFormat`. Callers that pass either prop must stop passing it.
* Search All Filters internals changed. `POPPER_MENU_SLOT_PROPS` and `POPPER_DRAWER_SLOT_PROPS` are removed from its `common/constants`. `VariableSizeListProps` takes `filteredItems`, `highlightedIndex` and `optionIdPrefix` in place of `selectCategoryViews`. `VariableSizeListItem` requires `highlighted` and `id`. `AutocompleteContextProps` changed shape, and `ValueItem` requires `categoryLabel`. Its terms are `role="option"` with `aria-selected`, in place of buttons with `aria-pressed`.
* `initBarCount` and `updateBarCount` are removed from `UseBarCount/utils`; use `getBarCount(expandable, expanded)` and `toggleExpanded`. `renderButtonText` in `Chart/utils` now takes whether the chart is expanded instead of the bar count.

### Features

* let a data dictionary attribute carry its examples as a list ([#1234](https://github.com/DataBiosphere/findable-ui/issues/1234)) ([#1235](https://github.com/DataBiosphere/findable-ui/issues/1235)) ([9911c77](https://github.com/DataBiosphere/findable-ui/commit/9911c77c445f7be04da2754b3bc8fe861f276208))


### Bug Fixes

* correct `KeyValueElType`'s button role and `AnchorLink`'s accessible name ([#1082](https://github.com/DataBiosphere/findable-ui/issues/1082)) ([#1241](https://github.com/DataBiosphere/findable-ui/issues/1241)) ([62a4a25](https://github.com/DataBiosphere/findable-ui/commit/62a4a250d88833b70e1b9c27a218a7d55f98eed2))
* count a range filter once in the filter count chip ([#1102](https://github.com/DataBiosphere/findable-ui/issues/1102)) ([#1221](https://github.com/DataBiosphere/findable-ui/issues/1221)) ([8263c73](https://github.com/DataBiosphere/findable-ui/commit/8263c73dbfdd80edee179ef22bf3f63c56f78f33))
* derive a chart's bar count from its current values, not the first render's ([#1098](https://github.com/DataBiosphere/findable-ui/issues/1098)) ([#1224](https://github.com/DataBiosphere/findable-ui/issues/1224)) ([de2deb8](https://github.com/DataBiosphere/findable-ui/commit/de2deb84cbd3c7a514bcf24010f15ea51c99e6bd))
* keep `analytics.css` tooltips working without `:has()` and ship `analytics.js` ([#1236](https://github.com/DataBiosphere/findable-ui/issues/1236)) ([#1237](https://github.com/DataBiosphere/findable-ui/issues/1237)) ([797eadd](https://github.com/DataBiosphere/findable-ui/commit/797eadd215427dffec3b354f00676a71c00880d8))
* let keyboard users reach the Search All Filters results ([#1214](https://github.com/DataBiosphere/findable-ui/issues/1214)) ([#1232](https://github.com/DataBiosphere/findable-ui/issues/1232)) ([7c53bef](https://github.com/DataBiosphere/findable-ui/commit/7c53bef190bd2deb5e414dd1d804a9cfcd5ce613))
* move keyboard focus into the header's navigation and account menus when they open ([#1215](https://github.com/DataBiosphere/findable-ui/issues/1215)) ([#1248](https://github.com/DataBiosphere/findable-ui/issues/1248)) ([83c92b2](https://github.com/DataBiosphere/findable-ui/commit/83c92b2cb143e874a3ec1b277966bb998f0b0224))
* remove the unused `setFileManifestFormat` and `manifestDownloadFormat` Export props ([#1106](https://github.com/DataBiosphere/findable-ui/issues/1106)) ([#1238](https://github.com/DataBiosphere/findable-ui/issues/1238)) ([3fba03d](https://github.com/DataBiosphere/findable-ui/commit/3fba03d404990e810824d4a20ecabd9e4c614470))
* stop the search all filters list mutating react-window's row style ([#1103](https://github.com/DataBiosphere/findable-ui/issues/1103)) ([#1229](https://github.com/DataBiosphere/findable-ui/issues/1229)) ([d508d54](https://github.com/DataBiosphere/findable-ui/commit/d508d54cff3cdbc639a99e5d03f4f9983e267c66))


### Chores

* declare Baseline widely available as the supported browsers and lint against it ([#1239](https://github.com/DataBiosphere/findable-ui/issues/1239)) ([#1244](https://github.com/DataBiosphere/findable-ui/issues/1244)) ([c1f071c](https://github.com/DataBiosphere/findable-ui/commit/c1f071ca60a478450b7bf0334ce07303e88e5c3f))


### Documentation

* show non-blocking Google Fonts loading in the `analytics.css` usage notes ([#1213](https://github.com/DataBiosphere/findable-ui/issues/1213)) ([#1240](https://github.com/DataBiosphere/findable-ui/issues/1240)) ([3c18980](https://github.com/DataBiosphere/findable-ui/commit/3c189806b33e5b7203ed61114c5db35d447f1992))


### Code Refactoring

* skip `CollapsableCell`'s pinned cell by cell identity, not by index ([#1230](https://github.com/DataBiosphere/findable-ui/issues/1230)) ([#1245](https://github.com/DataBiosphere/findable-ui/issues/1245)) ([4d6f0c3](https://github.com/DataBiosphere/findable-ui/commit/4d6f0c30c3fce072fd0b008b429bf995f9b93306))


### Performance Improvements

* make `usePlotOptions`'s memo reuse its result ([#1097](https://github.com/DataBiosphere/findable-ui/issues/1097)) ([#1222](https://github.com/DataBiosphere/findable-ui/issues/1222)) ([4d9db40](https://github.com/DataBiosphere/findable-ui/commit/4d9db405ad357de5467fdb26d679e83f3fde0ed5))

## [61.0.0](https://github.com/DataBiosphere/findable-ui/compare/v60.0.1...v61.0.0) (2026-11-11)


### ⚠ BREAKING CHANGES

* `closeAndRestoreFocus` moved from `lib/components/Table/components/TableFeatures/ColumnFilter/utils` to `lib/components/Filter/common/focus`. The `Checkbox` in `lib/components/Filter/components/views/select/components/Checkbox/checkbox` now defaults to `tabIndex={-1}`; pass `tabIndex={0}` for a standalone checkbox.
* `Footer` no longer renders the version chip for `versionInfo={false}`. The unused `isNodeBoolean` helper is removed, along with its module `lib/components/utils`.
* the `ky` peer range is now `^1.10.0` (was `^1.7.2`). The server-side-filtered entity list sends only `size` from `dataSource.defaultListParams`; its other keys (in practice only `sort`) are no longer sent. `buildListParams` is removed from the `SSFetchSSFilter` query module, and its exported `QueryKey` and `QueryParams` types change shape.
* `lib/hooks/useEntityList` is removed; `ExploreView` now sends statically loaded entities into explore state itself, so apps need no replacement.

### Features

* fetch the explore view's server-side-filtered entity list without the entity service ([#1197](https://github.com/DataBiosphere/findable-ui/issues/1197)) ([#1210](https://github.com/DataBiosphere/findable-ui/issues/1210)) ([726b988](https://github.com/DataBiosphere/findable-ui/commit/726b9882f9e60fd61ed8e790b5c368403ea7e388))
* send the client-side-fetched entity list into explore state from its own strategy ([#1195](https://github.com/DataBiosphere/findable-ui/issues/1195)) ([#1209](https://github.com/DataBiosphere/findable-ui/issues/1209)) ([3eb3abe](https://github.com/DataBiosphere/findable-ui/commit/3eb3abed0a4934611d98a6ba2c591a0f82d7fb62))


### Bug Fixes

* hide the footer's version chip when `versionInfo` is false ([#1086](https://github.com/DataBiosphere/findable-ui/issues/1086)) ([#1219](https://github.com/DataBiosphere/findable-ui/issues/1219)) ([777642c](https://github.com/DataBiosphere/findable-ui/commit/777642cadd04898595565b103dd528dcc99da178))
* move keyboard focus into a filter panel when it opens ([#1205](https://github.com/DataBiosphere/findable-ui/issues/1205)) ([#1212](https://github.com/DataBiosphere/findable-ui/issues/1212)) ([9df52ed](https://github.com/DataBiosphere/findable-ui/commit/9df52edb4ccc3db5cfe63e9ef4bf316d54076b6a))


### Tests

* cover `CollapsableCell` grouped rows and correct its JSDoc on placeholder cells ([#1089](https://github.com/DataBiosphere/findable-ui/issues/1089)) ([#1220](https://github.com/DataBiosphere/findable-ui/issues/1220)) ([3241d47](https://github.com/DataBiosphere/findable-ui/commit/3241d471adf37d42c41c654b6e09bf42e5df10ca))

## [60.0.1](https://github.com/DataBiosphere/findable-ui/compare/v60.0.0...v60.0.1) (2026-11-06)


### Bug Fixes

* pinned controls scroll the page on focus under next's swc emotion plugin ([#1206](https://github.com/DataBiosphere/findable-ui/issues/1206)) ([#1207](https://github.com/DataBiosphere/findable-ui/issues/1207)) ([4e61f46](https://github.com/DataBiosphere/findable-ui/commit/4e61f46871f17b4d76ce0317aad062baa0b757fd))

## [60.0.0](https://github.com/DataBiosphere/findable-ui/compare/v59.0.0...v60.0.0) (2026-11-04)


### ⚠ BREAKING CHANGES

* apps that import ViewSupport or ContactSupportIcon must drop those imports before upgrading.
* the supportrequest support form is removed, along with the components only it used. apps importing any of these lib paths must drop the imports before upgrading:
* ColumnFilterProps no longer extends MUI MenuProps; use the new placement prop (COLUMN_FILTER_PLACEMENT) instead of anchorOrigin/transformOrigin. the column filter panel is a role="dialog" (aria-haspopup="dialog"), not a role="menu", and MENU_PROPS is removed. desktop filter panels no longer render a .MuiBackdrop-root overlay.
* `PaginationIndex` no longer has `type` or `value`; it is `{ url }`, Azul's pagination link. The `AzulSearchIndex` type is removed.

### Features

* analytics stylesheet: don't recommend links inside `role="tooltip"` ([#1175](https://github.com/DataBiosphere/findable-ui/issues/1175)) ([#1179](https://github.com/DataBiosphere/findable-ui/issues/1179)) ([7e14318](https://github.com/DataBiosphere/findable-ui/commit/7e14318faa7cbdcd6af2946f2d15ebf2bd309d4e))
* fetch the explore view's client-side-filtered entity list with tanstack query ([#1190](https://github.com/DataBiosphere/findable-ui/issues/1190)) ([#1198](https://github.com/DataBiosphere/findable-ui/issues/1198)) ([f83f9a0](https://github.com/DataBiosphere/findable-ui/commit/f83f9a08485aab0d165cc7ad79a28c54b81548c6))
* let an index table switch between column presets from its toolbar ([#1182](https://github.com/DataBiosphere/findable-ui/issues/1182)) ([#1194](https://github.com/DataBiosphere/findable-ui/issues/1194)) ([09a375d](https://github.com/DataBiosphere/findable-ui/commit/09a375dbea481c5ae9c8bb3e522558b3fedab588))
* let the page scroll while a filter dropdown is open ([#1142](https://github.com/DataBiosphere/findable-ui/issues/1142)) ([#1180](https://github.com/DataBiosphere/findable-ui/issues/1180)) ([db3fa93](https://github.com/DataBiosphere/findable-ui/commit/db3fa934faaac2daf259b92d52caf9eccfe912f9))
* pilot tanstack query for the explore view's azul entity list ([#1185](https://github.com/DataBiosphere/findable-ui/issues/1185)) ([#1189](https://github.com/DataBiosphere/findable-ui/issues/1189)) ([df43510](https://github.com/DataBiosphere/findable-ui/commit/df43510bb4a81c0405d696716bd3bbf7d3b3f787))
* remove the supportrequest support form, which posted to terra's zendesk ([#1196](https://github.com/DataBiosphere/findable-ui/issues/1196)) ([#1200](https://github.com/DataBiosphere/findable-ui/issues/1200)) ([7fec0fc](https://github.com/DataBiosphere/findable-ui/commit/7fec0fca509be432aa919e65c54bd11b72ee11d2))
* remove the viewsupport floating support button, the last of the support components ([#1203](https://github.com/DataBiosphere/findable-ui/issues/1203)) ([#1204](https://github.com/DataBiosphere/findable-ui/issues/1204)) ([3531c9b](https://github.com/DataBiosphere/findable-ui/commit/3531c9b1f68f5b965becee22e4088c01d9c3ff45))


### Bug Fixes

* follow azul's next and previous pagination links instead of rebuilding paging requests ([#1183](https://github.com/DataBiosphere/findable-ui/issues/1183)) ([#1184](https://github.com/DataBiosphere/findable-ui/issues/1184)) ([864b022](https://github.com/DataBiosphere/findable-ui/commit/864b022dc89407cef462f872bf67c993927a30a8))
* pin the @observablehq/plot dev dependency to 0.6.17, whose types 0.6.18 breaks ([#1201](https://github.com/DataBiosphere/findable-ui/issues/1201)) ([#1202](https://github.com/DataBiosphere/findable-ui/issues/1202)) ([9605dfe](https://github.com/DataBiosphere/findable-ui/commit/9605dfebe5e8fdf8066f23367e83b429e199a82c))
* pin the devdependency to exactly 0.6.17. an exact version is needed: ([9605dfe](https://github.com/DataBiosphere/findable-ui/commit/9605dfebe5e8fdf8066f23367e83b429e199a82c))


### Chores

* replace forwardref with ref as a prop in filternoresultsfound ([#1057](https://github.com/DataBiosphere/findable-ui/issues/1057)) ([#1187](https://github.com/DataBiosphere/findable-ui/issues/1187)) ([2863bc7](https://github.com/DataBiosphere/findable-ui/commit/2863bc7d37a9834f48864d5dde32c5634e768d50))
* replace forwardref with ref as a prop in header navigation, slogan and menu ([#1047](https://github.com/DataBiosphere/findable-ui/issues/1047)) ([#1186](https://github.com/DataBiosphere/findable-ui/issues/1186)) ([bf50657](https://github.com/DataBiosphere/findable-ui/commit/bf50657cf6f57da6eaf1b48b028392851a76ebf5))

## [59.0.0](https://github.com/DataBiosphere/findable-ui/compare/v58.0.0...v59.0.0) (2026-10-29)


### ⚠ BREAKING CHANGES

* the modules under `lib/components/common/Button` listed here are removed; use MUI's `Button` from `@mui/material` instead. `button` (`Button`, `ButtonProps`): use MUI `Button` / `ButtonProps`, passing `startIcon={<Icon fontSize="small" />}` / `endIcon={...}` elements instead of the `StartIcon` / `EndIcon` component props. `components/ButtonPrimary`: use `<Button color="primary" variant="contained">` (`BUTTON_PROPS.PRIMARY_CONTAINED`). `components/ButtonSecondary`: use `<Button color="secondary" variant="contained">` (`BUTTON_PROPS.SECONDARY_CONTAINED`). `components/ButtonSecondaryOutline`: use `<Button color="secondary" variant="outlined">`. `components/ButtonTextPrimary`: use `<Button color="primary" variant="text">` (`BUTTON_PROPS.PRIMARY_TEXT`); the theme gives it the same transparent hover and underline. `components/ButtonText`, `components/ButtonTextUnderline` and `components/NavigationButton` are removed with no replacement (unused). `ButtonOutline` is now typed with MUI's `ButtonProps`, so it no longer accepts `StartIcon` / `EndIcon`; pass `startIcon` / `endIcon` elements instead. `ExportButton` (export form) now defaults to MUI `Button` and always passes the primary contained preset to the button it renders, including a `Button` passed in: a passed-in button that spreads its props after its own color and variant (e.g. `ButtonOutline`) renders primary contained. `CallToActionButton` defaults to MUI `Button` with the primary contained preset; a `ButtonElType` passed in gets no preset.

### Features

* add a download button to the data dictionary page ([#1143](https://github.com/DataBiosphere/findable-ui/issues/1143)) ([#1174](https://github.com/DataBiosphere/findable-ui/issues/1174)) ([fcb7dac](https://github.com/DataBiosphere/findable-ui/commit/fcb7dac21ca74d372204040412cfb587ee47fa66))
* let a consumer reset the chat state to its welcome prompt ([#1166](https://github.com/DataBiosphere/findable-ui/issues/1166)) ([#1171](https://github.com/DataBiosphere/findable-ui/issues/1171)) ([3edab3e](https://github.com/DataBiosphere/findable-ui/commit/3edab3ee8212e4822002562a468987b43136b1da))


### Bug Fixes

* centre the explore table's loading indicator on the visible part of the table ([#1173](https://github.com/DataBiosphere/findable-ui/issues/1173)) ([#1176](https://github.com/DataBiosphere/findable-ui/issues/1176)) ([5ae2113](https://github.com/DataBiosphere/findable-ui/commit/5ae2113add7602c526f3c0868da196779f2db675))


### Chores

* pin nwsapi so the a11y suite stops timing out in the no-lock ci job ([#1167](https://github.com/DataBiosphere/findable-ui/issues/1167)) ([#1169](https://github.com/DataBiosphere/findable-ui/issues/1169)) ([512312e](https://github.com/DataBiosphere/findable-ui/commit/512312eac276948579552d419b95a758a717ee98))


### Code Refactoring

* remove the button wrapper components and the core button ([#1126](https://github.com/DataBiosphere/findable-ui/issues/1126)) ([#1178](https://github.com/DataBiosphere/findable-ui/issues/1178)) ([211e7c9](https://github.com/DataBiosphere/findable-ui/commit/211e7c91d63855ebb399b4165f3489b6b8bcefc5))
* tidy useresizeobserver: disconnect on cleanup, document late mounts ([#1165](https://github.com/DataBiosphere/findable-ui/issues/1165)) ([#1170](https://github.com/DataBiosphere/findable-ui/issues/1170)) ([8eea111](https://github.com/DataBiosphere/findable-ui/commit/8eea111c270df29526f024c219cf43e055780834))

## [58.0.0](https://github.com/DataBiosphere/findable-ui/compare/v57.2.0...v58.0.0) (2026-10-27)


### ⚠ BREAKING CHANGES

* move the app header into flow and replace the measured layout offsets with css ([#998](https://github.com/DataBiosphere/findable-ui/issues/998)) (#1139)

### Features

* add an optional comparator for sorting facet values (filtersort.compare) ([#1160](https://github.com/DataBiosphere/findable-ui/issues/1160)) ([#1162](https://github.com/DataBiosphere/findable-ui/issues/1162)) ([bb78438](https://github.com/DataBiosphere/findable-ui/commit/bb78438f2c742ec3671beb68eb7b2dfba3234484))
* let a research assistant response set the input placeholder (inputplaceholder) ([#1163](https://github.com/DataBiosphere/findable-ui/issues/1163)) ([#1164](https://github.com/DataBiosphere/findable-ui/issues/1164)) ([482c0ae](https://github.com/DataBiosphere/findable-ui/commit/482c0ae30cd27a87d6e20fd4cb500be7b0093894))
* make the index table taller with a scrolling page layout ([#1122](https://github.com/DataBiosphere/findable-ui/issues/1122)) ([#1153](https://github.com/DataBiosphere/findable-ui/issues/1153)) ([f5318bf](https://github.com/DataBiosphere/findable-ui/commit/f5318bfe17241acfd7730d6207ce6d7e4ac77ded))
* move the app header into flow and replace the measured layout offsets with css ([#998](https://github.com/DataBiosphere/findable-ui/issues/998)) ([#1139](https://github.com/DataBiosphere/findable-ui/issues/1139)) ([9a1d05f](https://github.com/DataBiosphere/findable-ui/commit/9a1d05f6b8f166751d5fb02b3eb3a240ab9e47eb))


### Bug Fixes

* facet values sort by term on page load but by shown label after toggling the sort ([#1159](https://github.com/DataBiosphere/findable-ui/issues/1159)) ([#1161](https://github.com/DataBiosphere/findable-ui/issues/1161)) ([9d9576d](https://github.com/DataBiosphere/findable-ui/commit/9d9576d7f6f5c3291f5138a819d1e491ca3b9660))
* focusing the data dictionary search box scrolls the page ([#1137](https://github.com/DataBiosphere/findable-ui/issues/1137)) ([#1157](https://github.com/DataBiosphere/findable-ui/issues/1157)) ([7266da9](https://github.com/DataBiosphere/findable-ui/commit/7266da9c6127622fb8f96abdb352a89042213a37))
* keep content-page navigation and outline above the footer as it scrolls in ([#1149](https://github.com/DataBiosphere/findable-ui/issues/1149)) ([#1156](https://github.com/DataBiosphere/findable-ui/issues/1156)) ([977affe](https://github.com/DataBiosphere/findable-ui/commit/977affe1d670a60c63857aa98fe72a2d2e705333))
* polish the static analytics stylesheet's header, tooltip and typography ([#873](https://github.com/DataBiosphere/findable-ui/issues/873)) ([#1155](https://github.com/DataBiosphere/findable-ui/issues/1155)) ([a1c5bdb](https://github.com/DataBiosphere/findable-ui/commit/a1c5bdb0946c9cfadda51f9fdbc08d4778568b1d))


### Performance Improvements

* load the figure lightbox only when it opens ([#1146](https://github.com/DataBiosphere/findable-ui/issues/1146)) ([#1147](https://github.com/DataBiosphere/findable-ui/issues/1147)) ([bfe9ba8](https://github.com/DataBiosphere/findable-ui/commit/bfe9ba843ce21622762a3d4a20d9da3f13d7bc46))

## [57.2.0](https://github.com/DataBiosphere/findable-ui/compare/v57.1.0...v57.2.0) (2026-10-22)


### Features

* add a figure lightbox with zoom and pan ([#1130](https://github.com/DataBiosphere/findable-ui/issues/1130)) ([#1132](https://github.com/DataBiosphere/findable-ui/issues/1132)) ([ac40fbe](https://github.com/DataBiosphere/findable-ui/commit/ac40fbee7e183ea1f70d0f03b054712dd69bba96))


### Bug Fixes

* azulfiledownload drops the props tooltip injects, so its tooltip never opens ([#1127](https://github.com/DataBiosphere/findable-ui/issues/1127)) ([#1131](https://github.com/DataBiosphere/findable-ui/issues/1131)) ([e844727](https://github.com/DataBiosphere/findable-ui/commit/e844727e03fccef7186c356e3d23608b21591a04))
* emotion's :first-child ssr warning fires for styled() markdownrenderer and gridpaper ([#1128](https://github.com/DataBiosphere/findable-ui/issues/1128)) ([#1129](https://github.com/DataBiosphere/findable-ui/issues/1129)) ([abe65b3](https://github.com/DataBiosphere/findable-ui/commit/abe65b3c9b458192a99bb36c6da322c1f36e3296))
* nih account expiry warning says "1 days" ([#1109](https://github.com/DataBiosphere/findable-ui/issues/1109)) ([#1140](https://github.com/DataBiosphere/findable-ui/issues/1140)) ([a9ae53e](https://github.com/DataBiosphere/findable-ui/commit/a9ae53eb585bf0905b0b33f3440b27b90a6827b3))


### Chores

* replace forwardref with ref as a prop in button variants ([#1045](https://github.com/DataBiosphere/findable-ui/issues/1045)) ([#1124](https://github.com/DataBiosphere/findable-ui/issues/1124)) ([0af4323](https://github.com/DataBiosphere/findable-ui/commit/0af432394849139d0e76b67e88e56265498f7b0e))

## [57.1.0](https://github.com/DataBiosphere/findable-ui/compare/v57.0.1...v57.1.0) (2026-10-16)


### Features

* allow specifying ky options in site config ([#1063](https://github.com/DataBiosphere/findable-ui/issues/1063)) ([#1123](https://github.com/DataBiosphere/findable-ui/issues/1123)) ([9dfd2be](https://github.com/DataBiosphere/findable-ui/commit/9dfd2be1ca9d1ab20fbc63220ce9dda93b5f4a8e))


### Bug Fixes

* dialogtitle's close button is included in the dialog's accessible name ([#1111](https://github.com/DataBiosphere/findable-ui/issues/1111)) ([#1112](https://github.com/DataBiosphere/findable-ui/issues/1112)) ([baaea18](https://github.com/DataBiosphere/findable-ui/commit/baaea18903cd745c9c1c8d571061bd42863f601e))
* speed up the header menu fade to the theme's dialog timing ([#1062](https://github.com/DataBiosphere/findable-ui/issues/1062)) ([#1030](https://github.com/DataBiosphere/findable-ui/issues/1030)) ([9d23804](https://github.com/DataBiosphere/findable-ui/commit/9d23804d6940dab377ffb4125c9d38534c9edae7))


### Chores

* add a11y linting and axe story tests so icon-only controls keep their accessible name ([#1010](https://github.com/DataBiosphere/findable-ui/issues/1010)) ([#1070](https://github.com/DataBiosphere/findable-ui/issues/1070)) ([5975ba5](https://github.com/DataBiosphere/findable-ui/commit/5975ba5e232a80f2392851c83035b0e439c60ffe))
* delete eslint-suppressions.json now that the jsdoc burn-down is complete ([#1118](https://github.com/DataBiosphere/findable-ui/issues/1118)) ([#1119](https://github.com/DataBiosphere/findable-ui/issues/1119)) ([57d1ad2](https://github.com/DataBiosphere/findable-ui/commit/57d1ad2223305a77adaa9a9a211e0ce5df60a3d2))
* document exported symbols in components/common and prune their jsdoc suppressions ([#1033](https://github.com/DataBiosphere/findable-ui/issues/1033)) ([#1085](https://github.com/DataBiosphere/findable-ui/issues/1085)) ([cff3b5d](https://github.com/DataBiosphere/findable-ui/commit/cff3b5d42144e0599ba5293968f8a4710c2c528d))
* document exported symbols in components/datadictionary and components/index ([#1036](https://github.com/DataBiosphere/findable-ui/issues/1036)) ([#1101](https://github.com/DataBiosphere/findable-ui/issues/1101)) ([67a9758](https://github.com/DataBiosphere/findable-ui/commit/67a9758cdf4ae01026a5818f05e0bb9300291cbf))
* document exported symbols in components/export and prune their jsdoc suppressions ([#1038](https://github.com/DataBiosphere/findable-ui/issues/1038)) ([#1110](https://github.com/DataBiosphere/findable-ui/issues/1110)) ([d556c37](https://github.com/DataBiosphere/findable-ui/commit/d556c3766bb29f5ef786e3afd96fbacef68d6396))
* document exported symbols in components/filter and prune their jsdoc suppressions ([#1037](https://github.com/DataBiosphere/findable-ui/issues/1037)) ([#1105](https://github.com/DataBiosphere/findable-ui/issues/1105)) ([3ddb93e](https://github.com/DataBiosphere/findable-ui/commit/3ddb93e3b05f572066f59bfcb272a5609d10cc4e))
* document exported symbols in components/layout and prune their jsdoc suppressions ([#1034](https://github.com/DataBiosphere/findable-ui/issues/1034)) ([#1087](https://github.com/DataBiosphere/findable-ui/issues/1087)) ([72f99b0](https://github.com/DataBiosphere/findable-ui/commit/72f99b039ae7159e02c2128050836717dbe1a608))
* document exported symbols in components/table and prune their jsdoc suppressions ([#1035](https://github.com/DataBiosphere/findable-ui/issues/1035)) ([#1096](https://github.com/DataBiosphere/findable-ui/issues/1096)) ([b6a59a8](https://github.com/DataBiosphere/findable-ui/commit/b6a59a883e1b3d777d86a555509d612714dd6782))
* document exported symbols in hooks and prune their jsdoc suppressions ([#1039](https://github.com/DataBiosphere/findable-ui/issues/1039)) ([#1113](https://github.com/DataBiosphere/findable-ui/issues/1113)) ([87a1279](https://github.com/DataBiosphere/findable-ui/commit/87a12792f6f9315c29e0aad26e9ac4cf530f878c))
* document exported symbols in providers and prune their jsdoc suppressions ([#1040](https://github.com/DataBiosphere/findable-ui/issues/1040)) ([#1079](https://github.com/DataBiosphere/findable-ui/issues/1079)) ([5af65ca](https://github.com/DataBiosphere/findable-ui/commit/5af65cabbc06546400419bc0457ffe7bbc50ce00))
* document exported symbols in remaining components and prune their jsdoc suppressions ([#1042](https://github.com/DataBiosphere/findable-ui/issues/1042)) ([#1115](https://github.com/DataBiosphere/findable-ui/issues/1115)) ([04c1ab9](https://github.com/DataBiosphere/findable-ui/commit/04c1ab9e51353aaccf3869d194b6835dac2cf8b2))
* document exported symbols in views and prune their jsdoc suppressions ([#1041](https://github.com/DataBiosphere/findable-ui/issues/1041)) ([#1073](https://github.com/DataBiosphere/findable-ui/issues/1073)) ([0136bde](https://github.com/DataBiosphere/findable-ui/commit/0136bde213ae92bc0fb41d91538a6a6021b21dbe))
* document exported symbols outside components and prune their jsdoc suppressions ([#1043](https://github.com/DataBiosphere/findable-ui/issues/1043)) ([#1075](https://github.com/DataBiosphere/findable-ui/issues/1075)) ([0ba9361](https://github.com/DataBiosphere/findable-ui/commit/0ba93617aa0fd478a7b3ed633ccda92a853e68a1))

## [57.0.1](https://github.com/DataBiosphere/findable-ui/compare/v57.0.0...v57.0.1) (2026-10-09)


### Bug Fixes

* published .d.ts files keep bare src-relative imports, breaking sidebarprops ([#1058](https://github.com/DataBiosphere/findable-ui/issues/1058)) ([#1059](https://github.com/DataBiosphere/findable-ui/issues/1059)) ([75f547e](https://github.com/DataBiosphere/findable-ui/commit/75f547e965b383af229c0bbeec0db4813f3b8817))


### Chores

* enforce the jsdoc requirement with jsdoc/require-jsdoc ([#1008](https://github.com/DataBiosphere/findable-ui/issues/1008)) ([#1031](https://github.com/DataBiosphere/findable-ui/issues/1031)) ([57f3460](https://github.com/DataBiosphere/findable-ui/commit/57f34602a097e53dd492a19b1e42cb883033e3cc))

## [57.0.0](https://github.com/DataBiosphere/findable-ui/compare/v56.0.0...v57.0.0) (2026-10-06)


### ⚠ BREAKING CHANGES

* removes the published exports AZUL_FILE_REQUEST_DOWNLOAD_PENDING_TEST_ID and the azulFileDownload.styles module (StyledIconButton). the azul-file-request-download-pending test id no longer appears in the dom; the single button carries azul-file-request-download throughout.
* Authentication no longer takes a `Button` component prop; it takes `isMenuIn` and owns its button. The exported `renderButton` and `renderIconButton` helpers are removed. Callers that passed `Button` should pass `isMenuIn` instead. The sign-in icon button's `aria-label` can no longer be overridden by a caller, since there is no longer a prop to pass it through.
* `id` is a required field on the exported `DrawerContextProps` and `UseMenu` types, and `DIALOG_PROPS` for the header menu no longer carries `PaperProps` (moved to `DIALOG_PAPER_PROPS`). Consumers constructing a `DrawerContext` value or mocking `useMenu`/`useDrawer` must supply an `id`.
* `PAPER_PROPS.VARIANT.SEARCH_BAR` and the `searchbar` Paper variant are removed, along with its `PaperPropsVariantOverrides` augmentation. `useCloseOnEscape` has moved to `lib/hooks/UseCloseOnEscape/hook`. `SearchProps.Button` is replaced by `isMenuIn`, and `renderButton` / `renderIconButton` are no longer exported from the Search module. No consumer in the workspace uses any of these. Requires React >= 19.2 for `useEffectEvent`.

### Features

* add generic identitycell (title + tag chips + subtitle) table cell ([#1028](https://github.com/DataBiosphere/findable-ui/issues/1028)) ([#1029](https://github.com/DataBiosphere/findable-ui/issues/1029)) ([e7eb461](https://github.com/DataBiosphere/findable-ui/commit/e7eb461759820385b40232f40f653ec747f76dfd))


### Bug Fixes

* dialogtitle close button has no accessible name ([#1005](https://github.com/DataBiosphere/findable-ui/issues/1005)) ([#1007](https://github.com/DataBiosphere/findable-ui/issues/1007)) ([0bd0835](https://github.com/DataBiosphere/findable-ui/commit/0bd0835adc865a503ebe4c24d83bc40012ad0e00))
* filter drawer forwards filtersort props to the dom, warning on every mobile render ([#1004](https://github.com/DataBiosphere/findable-ui/issues/1004)) ([#1017](https://github.com/DataBiosphere/findable-ui/issues/1017)) ([ec69242](https://github.com/DataBiosphere/findable-ui/commit/ec6924216541c516431a375b0b8b2dee4243e838))
* give every icon-only iconbutton an accessible name ([#1006](https://github.com/DataBiosphere/findable-ui/issues/1006)) ([#1011](https://github.com/DataBiosphere/findable-ui/issues/1011)) ([c0238b4](https://github.com/DataBiosphere/findable-ui/commit/c0238b4a36360e65fed41ea755b147bb45184072))
* link fallback span leaks muilink-only props and drops classname ([#1022](https://github.com/DataBiosphere/findable-ui/issues/1022)) ([#1023](https://github.com/DataBiosphere/findable-ui/issues/1023)) ([fed0db9](https://github.com/DataBiosphere/findable-ui/commit/fed0db952e09c0b035ff7f687292dae4f0975ece))
* link spreads anchor-only props onto the invalid-url span, emitting invalid markup ([#1009](https://github.com/DataBiosphere/findable-ui/issues/1009)) ([#1016](https://github.com/DataBiosphere/findable-ui/issues/1016)) ([703883a](https://github.com/DataBiosphere/findable-ui/commit/703883a6211663d18d0441d53a665ce35a9f4a40))
* login-guarded requests run with the pre-login token after sign-in ([#1024](https://github.com/DataBiosphere/findable-ui/issues/1024)) ([#1025](https://github.com/DataBiosphere/findable-ui/issues/1025)) ([169752b](https://github.com/DataBiosphere/findable-ui/commit/169752b2ca894d68aefe394d1e5c5f095b2c6dbf))
* popup triggers announce no expanded state or popup role ([#1012](https://github.com/DataBiosphere/findable-ui/issues/1012)) ([#1015](https://github.com/DataBiosphere/findable-ui/issues/1015)) ([42159cc](https://github.com/DataBiosphere/findable-ui/commit/42159cc3fbb53aab38b39f2d82cfd1a2f523ba70))


### Code Refactoring

* collapse azulfiledownload into a single state-driven icon button ([#1013](https://github.com/DataBiosphere/findable-ui/issues/1013)) ([#1019](https://github.com/DataBiosphere/findable-ui/issues/1019)) ([12d6c95](https://github.com/DataBiosphere/findable-ui/commit/12d6c95d4b867fdf5721403dbde2761f374c6823))
* replace the header search dialog with a non-modal dropdown anchored to the toolbar ([#999](https://github.com/DataBiosphere/findable-ui/issues/999)) ([#1001](https://github.com/DataBiosphere/findable-ui/issues/1001)) ([6768fbf](https://github.com/DataBiosphere/findable-ui/commit/6768fbfd3bcc68ab5a7fcd06767711e184286072))


### Performance Improvements

* remove the authentication button render-prop to stop it remounting each render ([#1000](https://github.com/DataBiosphere/findable-ui/issues/1000)) ([#1018](https://github.com/DataBiosphere/findable-ui/issues/1018)) ([65d15ce](https://github.com/DataBiosphere/findable-ui/commit/65d15ce50d0949122c542e34277209b8dcec2db6))

## [56.0.0](https://github.com/DataBiosphere/findable-ui/compare/v55.0.0...v56.0.0) (2026-07-30)


### ⚠ BREAKING CHANGES

* error component: "to homepage" button does not return the user to the home page ([#963](https://github.com/DataBiosphere/findable-ui/issues/963)) (#975)

### Features

* add cached seeddatabase utility to avoid re-parsing catalogs per page ([#987](https://github.com/DataBiosphere/findable-ui/issues/987)) ([#994](https://github.com/DataBiosphere/findable-ui/issues/994)) ([94e3285](https://github.com/DataBiosphere/findable-ui/commit/94e32857b539b1cbd944ad12488db88bb182b6c4))


### Bug Fixes

* error component: "to homepage" button does not return the user to the home page ([#963](https://github.com/DataBiosphere/findable-ui/issues/963)) ([0dafe85](https://github.com/DataBiosphere/findable-ui/commit/0dafe8592f060ac921371c549309d74f6eb71dba))
* error component: "to homepage" button does not return the user to the home page ([#963](https://github.com/DataBiosphere/findable-ui/issues/963)) ([#975](https://github.com/DataBiosphere/findable-ui/issues/975)) ([0dafe85](https://github.com/DataBiosphere/findable-ui/commit/0dafe8592f060ac921371c549309d74f6eb71dba))
* re-render grouped mobile card on sub-row selection change ([#995](https://github.com/DataBiosphere/findable-ui/issues/995)) ([#996](https://github.com/DataBiosphere/findable-ui/issues/996)) ([4e2c794](https://github.com/DataBiosphere/findable-ui/commit/4e2c79437752e8a5e14b7b6ef8b4a4e1b0ef57ff))


### Chores

* improve npm audit results with non-breaking dependency upgrades ([#981](https://github.com/DataBiosphere/findable-ui/issues/981)) ([#982](https://github.com/DataBiosphere/findable-ui/issues/982)) ([ee096d6](https://github.com/DataBiosphere/findable-ui/commit/ee096d6f339def1d66bdcc68ecc893ffdd76f967))
* mark @observablehq/plot as optional in peerdependenciesmeta ([#988](https://github.com/DataBiosphere/findable-ui/issues/988)) ([#990](https://github.com/DataBiosphere/findable-ui/issues/990)) ([38ba4c3](https://github.com/DataBiosphere/findable-ui/commit/38ba4c3dfbf055a4c4d6a1bd19935ef74b3d33ee))
* rename misspelled file entites.ts to entities.ts ([#985](https://github.com/DataBiosphere/findable-ui/issues/985)) ([#986](https://github.com/DataBiosphere/findable-ui/issues/986)) ([7dc3c70](https://github.com/DataBiosphere/findable-ui/commit/7dc3c703702cad73ba240314b7d5927945d3c656))
* upgrade prettier to latest and reformat ([#983](https://github.com/DataBiosphere/findable-ui/issues/983)) ([#984](https://github.com/DataBiosphere/findable-ui/issues/984)) ([fe56eb2](https://github.com/DataBiosphere/findable-ui/commit/fe56eb2e44adcc5caf5c8cb6170af77b2d7ee4cc))


### Performance Improvements

* code-split chartview so @observablehq/plot isn't bundled for chart-less consumers ([#989](https://github.com/DataBiosphere/findable-ui/issues/989)) ([#991](https://github.com/DataBiosphere/findable-ui/issues/991)) ([ed0462a](https://github.com/DataBiosphere/findable-ui/commit/ed0462a3dd89913ddd6f2b911047b7740010a82e))
* memoize the virtualized table rows ([#992](https://github.com/DataBiosphere/findable-ui/issues/992)) ([#993](https://github.com/DataBiosphere/findable-ui/issues/993)) ([a839f19](https://github.com/DataBiosphere/findable-ui/commit/a839f19c773475f44dc7c9e1a6853eee48b00c7a))


### Continuous Integration

* pin github actions by commit sha at current versions ([#979](https://github.com/DataBiosphere/findable-ui/issues/979)) ([66bc7f1](https://github.com/DataBiosphere/findable-ui/commit/66bc7f1be3e0bc8ffd934b21aad714db4bd087c3))
* pin github actions by commit sha at current versions ([#980](https://github.com/DataBiosphere/findable-ui/issues/980)) ([66bc7f1](https://github.com/DataBiosphere/findable-ui/commit/66bc7f1be3e0bc8ffd934b21aad714db4bd087c3))
* upgrade release-please-action from v4 to v5 ([#977](https://github.com/DataBiosphere/findable-ui/issues/977)) ([926d94a](https://github.com/DataBiosphere/findable-ui/commit/926d94a7775b9960077a9e2327cdd2b76b9348de))
* upgrade release-please-action from v4 to v5 ([#978](https://github.com/DataBiosphere/findable-ui/issues/978)) ([926d94a](https://github.com/DataBiosphere/findable-ui/commit/926d94a7775b9960077a9e2327cdd2b76b9348de))

## [55.0.0](https://github.com/DataBiosphere/findable-ui/compare/v54.1.0...v55.0.0) (2026-07-01)


### ⚠ BREAKING CHANGES

* **login:** removed the published login/components/button export; use the buttons component instead.

### Features

* **login:** enlarge terms checkbox tap target and add sign-in loading state ([#965](https://github.com/DataBiosphere/findable-ui/issues/965)) ([1ab5a65](https://github.com/DataBiosphere/findable-ui/commit/1ab5a6531529b2e29d2d3cf840b040f18283a2c3))
* searchbar: reset pagination param when submitting a new search ([#973](https://github.com/DataBiosphere/findable-ui/issues/973)) ([#974](https://github.com/DataBiosphere/findable-ui/issues/974)) ([afe960d](https://github.com/DataBiosphere/findable-ui/commit/afe960da8a29c7522d95889415af350ad6f3f4ab))


### Bug Fixes

* **login:** share sign-in double-submit guard across login page and dialog ([#968](https://github.com/DataBiosphere/findable-ui/issues/968)) ([#969](https://github.com/DataBiosphere/findable-ui/issues/969)) ([61c0c77](https://github.com/DataBiosphere/findable-ui/commit/61c0c772ab12c1f625b59dfb850cdc7acf9a4fe6))
* render assistant markdown in researchview assistantmessage ([#966](https://github.com/DataBiosphere/findable-ui/issues/966)) ([#970](https://github.com/DataBiosphere/findable-ui/issues/970)) ([4a13a8e](https://github.com/DataBiosphere/findable-ui/commit/4a13a8e120d6d3ac90676c8f395d6b094061e1a4))


### Performance Improvements

* memoize the markdownrenderer unified processor ([#971](https://github.com/DataBiosphere/findable-ui/issues/971)) ([#972](https://github.com/DataBiosphere/findable-ui/issues/972)) ([5b190da](https://github.com/DataBiosphere/findable-ui/commit/5b190dac95a424414705665bbf13889c303cfbd3))

## [54.1.0](https://github.com/DataBiosphere/findable-ui/compare/v54.0.0...v54.1.0) (2026-06-11)


### Features

* accept classname on loginview (and login) for consumer styling ([#954](https://github.com/DataBiosphere/findable-ui/issues/954)) ([#957](https://github.com/DataBiosphere/findable-ui/issues/957)) ([5b148c1](https://github.com/DataBiosphere/findable-ui/commit/5b148c17857659b66b2a6f4b373533588dd47b9d))
* loginview should honor nextauth callbackurl from the query string (middleware-friendly) ([#955](https://github.com/DataBiosphere/findable-ui/issues/955)) ([#959](https://github.com/DataBiosphere/findable-ui/issues/959)) ([197edd8](https://github.com/DataBiosphere/findable-ui/commit/197edd8e42e2dbff4f269fbb122a76126add96f5))
* logout should navigate by default so middleware can enforce auth on the next render ([#956](https://github.com/DataBiosphere/findable-ui/issues/956)) ([#960](https://github.com/DataBiosphere/findable-ui/issues/960)) ([a97d38c](https://github.com/DataBiosphere/findable-ui/commit/a97d38c681a4e95aa09e41359f2e71b3131fa957))


### Bug Fixes

* header sign in honors configured path and preserves callbackurl ([#961](https://github.com/DataBiosphere/findable-ui/issues/961)) ([#962](https://github.com/DataBiosphere/findable-ui/issues/962)) ([6dbdd11](https://github.com/DataBiosphere/findable-ui/commit/6dbdd113c4516ec82368ceea79bc2b95f76ca7a2))

## [54.0.0](https://github.com/DataBiosphere/findable-ui/compare/v53.1.0...v54.0.0) (2026-06-05)


### ⚠ BREAKING CHANGES

* filtertag overflow via resizeobserver ([#949](https://github.com/DataBiosphere/findable-ui/issues/949)) (#951)
* enable react-hooks v7 rules and address surfaced anti-patterns ([#941](https://github.com/DataBiosphere/findable-ui/issues/941)) (#950)
* next.js 16 prep: pin 'next' peer dep to ^16 ([#933](https://github.com/DataBiosphere/findable-ui/issues/933)) (#942)
* next.js 16 prep: bump eslint-config-next + @next/eslint-plugin-next to v16 ([#932](https://github.com/DataBiosphere/findable-ui/issues/932)) (#939)

### Features

* useRouter().pathname → usePathname() ([#928](https://github.com/DataBiosphere/findable-ui/issues/928)) ([#938](https://github.com/DataBiosphere/findable-ui/issues/938)) ([4a24996](https://github.com/DataBiosphere/findable-ui/commit/4a249966ccfadec1ad37a0eb0a9e194ef369189e))


### Bug Fixes

* azulfiledownload: accept ref so it can be used as a tooltip child without a span wrapper ([#944](https://github.com/DataBiosphere/findable-ui/issues/944)) ([#946](https://github.com/DataBiosphere/findable-ui/issues/946)) ([04868a1](https://github.com/DataBiosphere/findable-ui/commit/04868a10e6692a2d140ef70c0bebf58630d43e1b))
* componentcreator: avoid wrapping children in array for createelement ([#552](https://github.com/DataBiosphere/findable-ui/issues/552)) ([#945](https://github.com/DataBiosphere/findable-ui/issues/945)) ([3324d77](https://github.com/DataBiosphere/findable-ui/commit/3324d77a8d8936e6b3650655941c5518a53ed259))
* filtertag overflow via resizeobserver ([#949](https://github.com/DataBiosphere/findable-ui/issues/949)) ([#951](https://github.com/DataBiosphere/findable-ui/issues/951)) ([d473ab6](https://github.com/DataBiosphere/findable-ui/commit/d473ab6bdce48a43d281fc5ec64ab0bb55531597))


### Chores

* enable react-hooks v7 rules and address surfaced anti-patterns ([#941](https://github.com/DataBiosphere/findable-ui/issues/941)) ([#950](https://github.com/DataBiosphere/findable-ui/issues/950)) ([7ef5366](https://github.com/DataBiosphere/findable-ui/commit/7ef5366e51bd7d5f11e2166466aa37d59c7e03ea))
* migrate findable-ui eslint to flat config ([#926](https://github.com/DataBiosphere/findable-ui/issues/926)) ([#936](https://github.com/DataBiosphere/findable-ui/issues/936)) ([745c127](https://github.com/DataBiosphere/findable-ui/commit/745c127113df2e060f651c659f5322caa016a2cf))
* next.js 16 prep: bump eslint-config-next + @next/eslint-plugin-next to v16 ([#932](https://github.com/DataBiosphere/findable-ui/issues/932)) ([#939](https://github.com/DataBiosphere/findable-ui/issues/939)) ([42b73de](https://github.com/DataBiosphere/findable-ui/commit/42b73de156dd4728eda5cd65208897e44fb2fb95))
* next.js 16 prep: pin 'next' peer dep to ^16 ([#933](https://github.com/DataBiosphere/findable-ui/issues/933)) ([#942](https://github.com/DataBiosphere/findable-ui/issues/942)) ([8481542](https://github.com/DataBiosphere/findable-ui/commit/8481542361dc21224bba40d9eeaecc1aef8bb2af))
* remove redundant glob ^11.0.4 override ([#940](https://github.com/DataBiosphere/findable-ui/issues/940)) ([#948](https://github.com/DataBiosphere/findable-ui/issues/948)) ([83903dd](https://github.com/DataBiosphere/findable-ui/commit/83903dd69ee7257e222509ea5697e4f604fc257b))


### Documentation

* next.js 16 prep: changelog + peer-dep guidance for consumers ([#935](https://github.com/DataBiosphere/findable-ui/issues/935)) ([#947](https://github.com/DataBiosphere/findable-ui/issues/947)) ([f484239](https://github.com/DataBiosphere/findable-ui/commit/f484239589c07827d62f2a5dc9b95033e5233986))

## [53.1.0](https://github.com/DataBiosphere/findable-ui/compare/v53.0.0...v53.1.0) (2026-05-20)


### Features

* collapsible terrasetupform with opt-in prop ([#921](https://github.com/DataBiosphere/findable-ui/issues/921)) ([#922](https://github.com/DataBiosphere/findable-ui/issues/922)) ([10b1e6c](https://github.com/DataBiosphere/findable-ui/commit/10b1e6c6b481bc6437f636b4ab9bcd3b315528f0))


### Chores

* add sideeffects field to package.json to enable bundler tree-shaking ([#886](https://github.com/DataBiosphere/findable-ui/issues/886)) ([#923](https://github.com/DataBiosphere/findable-ui/issues/923)) ([567519a](https://github.com/DataBiosphere/findable-ui/commit/567519a09a70c38e723f7797dc6934f50d1a9bb3))

## [53.0.0](https://github.com/DataBiosphere/findable-ui/compare/v52.2.0...v53.0.0) (2026-05-20)


### ⚠ BREAKING CHANGES

* filter popover: flip placement above the trigger row when bottom-anchored ([#912](https://github.com/DataBiosphere/findable-ui/issues/912)) (#915)
* remove deprecated markdown component and isomorphic-dompurify peer dependency ([#914](https://github.com/DataBiosphere/findable-ui/issues/914)) (#919)

### Features

* filter popover: flip placement above the trigger row when bottom-anchored ([#912](https://github.com/DataBiosphere/findable-ui/issues/912)) ([#915](https://github.com/DataBiosphere/findable-ui/issues/915)) ([44a7784](https://github.com/DataBiosphere/findable-ui/commit/44a7784bd94624b1d781896d743aa35735dea7a2))
* remove deprecated markdown component and isomorphic-dompurify peer dependency ([#914](https://github.com/DataBiosphere/findable-ui/issues/914)) ([#919](https://github.com/DataBiosphere/findable-ui/issues/919)) ([6806e52](https://github.com/DataBiosphere/findable-ui/commit/6806e525b403b79626f8c74cb358ff6243d1f124))

## [52.2.0](https://github.com/DataBiosphere/findable-ui/compare/v52.1.0...v52.2.0) (2026-05-12)


### Features

* add GA4 login event tracking ([#916](https://github.com/DataBiosphere/findable-ui/issues/916)) ([c305aed](https://github.com/DataBiosphere/findable-ui/commit/c305aed3fe3acf5b2d2eadcf2362d26d89bf6c22))

## [52.1.0](https://github.com/DataBiosphere/findable-ui/compare/v52.0.0...v52.1.0) (2026-05-05)


### Features

* render error for invalid categorykey in filter url param (cs filtering) ([#901](https://github.com/DataBiosphere/findable-ui/issues/901)) ([#902](https://github.com/DataBiosphere/findable-ui/issues/902)) ([db04aaa](https://github.com/DataBiosphere/findable-ui/commit/db04aaa9c893999306fa488da834acc4dd384bba))

## [52.0.0](https://github.com/DataBiosphere/findable-ui/compare/v51.1.0...v52.0.0) (2026-05-05)


### ⚠ BREAKING CHANGES

* support oauth authorization code flow ([#906](https://github.com/DataBiosphere/findable-ui/issues/906)) (#905)

### Features

* support oauth authorization code flow ([#906](https://github.com/DataBiosphere/findable-ui/issues/906)) ([#905](https://github.com/DataBiosphere/findable-ui/issues/905)) ([86e57b5](https://github.com/DataBiosphere/findable-ui/commit/86e57b58168047a355116e3b0a58cfb908c2b745))


### Chores

* remove unused react-gtm-module peer dependency ([#887](https://github.com/DataBiosphere/findable-ui/issues/887)) ([#903](https://github.com/DataBiosphere/findable-ui/issues/903)) ([2170437](https://github.com/DataBiosphere/findable-ui/commit/2170437991f5605cafcd3219bcfe15806552c8de))

## [51.1.0](https://github.com/DataBiosphere/findable-ui/compare/v51.0.2...v51.1.0) (2026-04-28)


### Features

* support default per-entity filters via tableOptions.initialState.columnFilters ([#893](https://github.com/DataBiosphere/findable-ui/issues/893)) ([#897](https://github.com/DataBiosphere/findable-ui/issues/897)) ([434691f](https://github.com/DataBiosphere/findable-ui/commit/434691ffbc35f34c01544aa6c6d30bdec88d3b6b))


### Bug Fixes

* restore early exit in buildNextEntities to preserve non-current entity queries ([#894](https://github.com/DataBiosphere/findable-ui/issues/894)) ([#895](https://github.com/DataBiosphere/findable-ui/issues/895)) ([24a4fdf](https://github.com/DataBiosphere/findable-ui/commit/24a4fdf42a58fd7a3a9479c7b45b86b6c760507a))
* validate filter query params and surface errors inside error boundary ([#898](https://github.com/DataBiosphere/findable-ui/issues/898)) ([#899](https://github.com/DataBiosphere/findable-ui/issues/899)) ([e4563b5](https://github.com/DataBiosphere/findable-ui/commit/e4563b59a5c5721029dda470393dee47573fda94))

## [51.0.2](https://github.com/DataBiosphere/findable-ui/compare/v51.0.1...v51.0.2) (2026-04-24)


### Bug Fixes

* range filter min/max displays -infinity when actual minimum is 0 ([#889](https://github.com/DataBiosphere/findable-ui/issues/889)) ([#890](https://github.com/DataBiosphere/findable-ui/issues/890)) ([57fa1b9](https://github.com/DataBiosphere/findable-ui/commit/57fa1b97b848174cf852dede27b8ecbdc1c4aba5))

## [51.0.1](https://github.com/DataBiosphere/findable-ui/compare/v51.0.0...v51.0.1) (2026-04-22)


### Bug Fixes

* move token-change reset from ExploreStateProvider to useEntityList ([#310](https://github.com/DataBiosphere/findable-ui/issues/310)) ([56ab1ed](https://github.com/DataBiosphere/findable-ui/commit/56ab1edcc0818e1f3be30adfa4411c144e1236e9))
* move token-change reset from explorestateprovider to useentitylist ([#310](https://github.com/DataBiosphere/findable-ui/issues/310)) ([#883](https://github.com/DataBiosphere/findable-ui/issues/883)) ([56ab1ed](https://github.com/DataBiosphere/findable-ui/commit/56ab1edcc0818e1f3be30adfa4411c144e1236e9))


### Chores

* enable `prettier-plugin-organize-imports` ([#878](https://github.com/DataBiosphere/findable-ui/issues/878)) ([#879](https://github.com/DataBiosphere/findable-ui/issues/879)) ([db80174](https://github.com/DataBiosphere/findable-ui/commit/db80174cbf31c30158414e15a33eee05031355c8))

## [51.0.0](https://github.com/DataBiosphere/findable-ui/compare/v50.8.0...v51.0.0) (2026-04-20)


### ⚠ BREAKING CHANGES

* make nextauth and google auth integrations tree-shakeable and conditional imports ([#719](https://github.com/DataBiosphere/findable-ui/issues/719)) (#769)

### Chores

* make nextauth and google auth integrations tree-shakeable and conditional imports ([#719](https://github.com/DataBiosphere/findable-ui/issues/719)) ([#769](https://github.com/DataBiosphere/findable-ui/issues/769)) ([0c46365](https://github.com/DataBiosphere/findable-ui/commit/0c4636592564b4b7e028f7fb4bccd26e90ac294e))

## [50.8.0](https://github.com/DataBiosphere/findable-ui/compare/v50.7.1...v50.8.0) (2026-04-16)


### Features

* update attribute required prop to support strongly recommended ([#875](https://github.com/DataBiosphere/findable-ui/issues/875)) ([#876](https://github.com/DataBiosphere/findable-ui/issues/876)) ([88a9a83](https://github.com/DataBiosphere/findable-ui/commit/88a9a8398ccbd3175eec4a4aab57efd0590bf2ce))

## [50.7.1](https://github.com/DataBiosphere/findable-ui/compare/v50.7.0...v50.7.1) (2026-04-09)


### Bug Fixes

* update type declarations to import from lib/ instead of src/ ([#865](https://github.com/DataBiosphere/findable-ui/issues/865)) ([#870](https://github.com/DataBiosphere/findable-ui/issues/870)) ([3ea6ca5](https://github.com/DataBiosphere/findable-ui/commit/3ea6ca5858771d1023df882dddfd6e7d8313ba5e))


### Code Refactoring

* update type declarations to import from lib/ instead of src/ ([#865](https://github.com/DataBiosphere/findable-ui/issues/865)) ([3ea6ca5](https://github.com/DataBiosphere/findable-ui/commit/3ea6ca5858771d1023df882dddfd6e7d8313ba5e))

## [50.7.0](https://github.com/DataBiosphere/findable-ui/compare/v50.6.1...v50.7.0) (2026-04-05)


### Features

* add link/unlink scripts for local co-development ([#867](https://github.com/DataBiosphere/findable-ui/issues/867)) ([a0f70c8](https://github.com/DataBiosphere/findable-ui/commit/a0f70c881478da8a61b229e8e55d69601e1372db))

## [50.6.1](https://github.com/DataBiosphere/findable-ui/compare/v50.6.0...v50.6.1) (2026-04-03)


### Chores

* add files field to package.json ([#864](https://github.com/DataBiosphere/findable-ui/issues/864)) ([ca06e48](https://github.com/DataBiosphere/findable-ui/commit/ca06e48557eec8fd07d55c5c25dd12972b1e880d))

## [50.6.0](https://github.com/DataBiosphere/findable-ui/compare/v50.5.0...v50.6.0) (2026-04-02)


### Features

* add disabled prop with coming soon chip to exportmethod ([#861](https://github.com/DataBiosphere/findable-ui/issues/861)) ([#862](https://github.com/DataBiosphere/findable-ui/issues/862)) ([3fa93b2](https://github.com/DataBiosphere/findable-ui/commit/3fa93b26afbf4c7c4f86c2527d1d05af495fb343))

## [50.5.0](https://github.com/DataBiosphere/findable-ui/compare/v50.4.0...v50.5.0) (2026-04-02)


### Features

* add optional icon support to exportmethod component ([#857](https://github.com/DataBiosphere/findable-ui/issues/857)) ([#858](https://github.com/DataBiosphere/findable-ui/issues/858)) ([07b8a32](https://github.com/DataBiosphere/findable-ui/commit/07b8a32e4cae25085be9d178a0115fd9529a4c1a))


### Bug Fixes

* allow href clicks in export text to override (and cancel) row clicks ([#855](https://github.com/DataBiosphere/findable-ui/issues/855)) ([#859](https://github.com/DataBiosphere/findable-ui/issues/859)) ([9e721fa](https://github.com/DataBiosphere/findable-ui/commit/9e721fa50492414bd6154b837ccdace4966f5b94))

## [50.4.0](https://github.com/DataBiosphere/findable-ui/compare/v50.3.0...v50.4.0) (2026-03-30)


### Features

* refactor exportmethod to card-based layout ([#848](https://github.com/DataBiosphere/findable-ui/issues/848)) ([bfc09d3](https://github.com/DataBiosphere/findable-ui/commit/bfc09d35c4e3d5fa55a7ab6f9e50eb88b23f31f0))
* update export/download ui ([#848](https://github.com/DataBiosphere/findable-ui/issues/848)) ([#853](https://github.com/DataBiosphere/findable-ui/issues/853)) ([bfc09d3](https://github.com/DataBiosphere/findable-ui/commit/bfc09d35c4e3d5fa55a7ab6f9e50eb88b23f31f0))

## [50.3.0](https://github.com/DataBiosphere/findable-ui/compare/v50.2.1...v50.3.0) (2026-03-27)


### Features

* convert input to controlled component with inputprovider ([#815](https://github.com/DataBiosphere/findable-ui/issues/815)) ([#843](https://github.com/DataBiosphere/findable-ui/issues/843)) ([699f186](https://github.com/DataBiosphere/findable-ui/commit/699f186f8bff76a0806e2afe93bfd5815fea698b))

## [50.2.1](https://github.com/DataBiosphere/findable-ui/compare/v50.2.0...v50.2.1) (2026-03-25)


### Bug Fixes

* set poweredbyclevercanary image height to 32px ([#845](https://github.com/DataBiosphere/findable-ui/issues/845)) ([fd1cbcc](https://github.com/DataBiosphere/findable-ui/commit/fd1cbcc985f4b56d7cca53d5eddf0c710d889c92))

## [50.2.0](https://github.com/DataBiosphere/findable-ui/compare/v50.1.1...v50.2.0) (2026-03-25)


### Features

* add poweredbyclevercanary component to footer ([#838](https://github.com/DataBiosphere/findable-ui/issues/838)) ([#840](https://github.com/DataBiosphere/findable-ui/issues/840)) ([fbdcfaf](https://github.com/DataBiosphere/findable-ui/commit/fbdcfaf1b377ed765934cb885a923ae06122c540))


### Chores

* update storybook to 10.3.3 ([#839](https://github.com/DataBiosphere/findable-ui/issues/839)) ([95b3792](https://github.com/DataBiosphere/findable-ui/commit/95b3792dc7033f8ff664e247285c205243b1fdce))
* update storybook to 10.3.3 ([#841](https://github.com/DataBiosphere/findable-ui/issues/841)) ([95b3792](https://github.com/DataBiosphere/findable-ui/commit/95b3792dc7033f8ff664e247285c205243b1fdce))

## [50.1.1](https://github.com/DataBiosphere/findable-ui/compare/v50.1.0...v50.1.1) (2026-03-23)


### Bug Fixes

* update NIH account text to NIH Researcher Auth Service (RAS) account ([#835](https://github.com/DataBiosphere/findable-ui/issues/835)) ([b5fbb62](https://github.com/DataBiosphere/findable-ui/commit/b5fbb6277cef7c586b7e4157f509d904fb719e59))
* update NIH account text to NIH Researcher Auth Service (RAS) account [#4719](https://github.com/DataBiosphere/findable-ui/issues/4719) ([b5fbb62](https://github.com/DataBiosphere/findable-ui/commit/b5fbb6277cef7c586b7e4157f509d904fb719e59))

## [50.1.0](https://github.com/DataBiosphere/findable-ui/compare/v50.0.0...v50.1.0) (2026-03-20)


### Features

* add dataset-specific analytics events for exports ([#831](https://github.com/DataBiosphere/findable-ui/issues/831)) ([aea5262](https://github.com/DataBiosphere/findable-ui/commit/aea526241a92767f51ed7f8540869484502a1478))

## [50.0.0](https://github.com/DataBiosphere/findable-ui/compare/v49.6.0...v50.0.0) (2026-03-20)


### ⚠ BREAKING CHANGES

* update minor dependencies to resolve npm audit vulnerabilities ([#828](https://github.com/DataBiosphere/findable-ui/issues/828))

### Bug Fixes

* update 'open to terra' button to be a href ([#825](https://github.com/DataBiosphere/findable-ui/issues/825)) ([#826](https://github.com/DataBiosphere/findable-ui/issues/826)) ([49f686a](https://github.com/DataBiosphere/findable-ui/commit/49f686ac3eae32c9dbe3dfb1762f5c7a62a1ed12))
* update nih account title to include researcher auth service (ras) ([#832](https://github.com/DataBiosphere/findable-ui/issues/832)) ([#833](https://github.com/DataBiosphere/findable-ui/issues/833)) ([bc424e6](https://github.com/DataBiosphere/findable-ui/commit/bc424e66e2babe513faf12302070bec67554d4be))


### Chores

* update minor dependencies to resolve npm audit vulnerabilities ([#827](https://github.com/DataBiosphere/findable-ui/issues/827)) ([954fe91](https://github.com/DataBiosphere/findable-ui/commit/954fe91ff941bb0abfedcb5dd0e10d773d6b5cd4))
* update minor dependencies to resolve npm audit vulnerabilities ([#828](https://github.com/DataBiosphere/findable-ui/issues/828)) ([954fe91](https://github.com/DataBiosphere/findable-ui/commit/954fe91ff941bb0abfedcb5dd0e10d773d6b5cd4))

## [49.6.0](https://github.com/DataBiosphere/findable-ui/compare/v49.5.0...v49.6.0) (2026-03-12)


### Features

* drop extracted mentions and mappings from chat response display ([#822](https://github.com/DataBiosphere/findable-ui/issues/822)) ([#823](https://github.com/DataBiosphere/findable-ui/issues/823)) ([a8a33e8](https://github.com/DataBiosphere/findable-ui/commit/a8a33e86a44f5707b15da60e585b8e25010e6d94))

## [49.5.0](https://github.com/DataBiosphere/findable-ui/compare/v49.4.1...v49.5.0) (2026-03-12)


### Features

* migrate NIH account link check to ECM API [#819](https://github.com/DataBiosphere/findable-ui/issues/819) ([#820](https://github.com/DataBiosphere/findable-ui/issues/820)) ([34e5c2f](https://github.com/DataBiosphere/findable-ui/commit/34e5c2fcae9dfddb102ba03dce60658da7a4d4c7))
* migrate NIH account link check to External Credentials Manager API [#819](https://github.com/DataBiosphere/findable-ui/issues/819) ([34e5c2f](https://github.com/DataBiosphere/findable-ui/commit/34e5c2fcae9dfddb102ba03dce60658da7a4d4c7))

## [49.4.1](https://github.com/DataBiosphere/findable-ui/compare/v49.4.0...v49.4.1) (2026-03-10)


### Bug Fixes

* update metadata download to use azul_url ([#817](https://github.com/DataBiosphere/findable-ui/issues/817)) ([e493d99](https://github.com/DataBiosphere/findable-ui/commit/e493d9938b3603ccd0bbf0d7f5dda2586ec53d00))
* update metadata download to use azul_url [#816](https://github.com/DataBiosphere/findable-ui/issues/816) ([e493d99](https://github.com/DataBiosphere/findable-ui/commit/e493d9938b3603ccd0bbf0d7f5dda2586ec53d00))

## [49.4.0](https://github.com/DataBiosphere/findable-ui/compare/v49.3.0...v49.4.0) (2026-03-04)


### Features

* add tracking to research mode submit ([#812](https://github.com/DataBiosphere/findable-ui/issues/812)) ([#813](https://github.com/DataBiosphere/findable-ui/issues/813)) ([de4fac9](https://github.com/DataBiosphere/findable-ui/commit/de4fac9690dadd441fa14b5edafe8691f0bc5ebb))

## [49.3.0](https://github.com/DataBiosphere/findable-ui/compare/v49.2.0...v49.3.0) (2026-03-02)


### Features

* render the research toggle button after the search toggle ([#809](https://github.com/DataBiosphere/findable-ui/issues/809)) ([#810](https://github.com/DataBiosphere/findable-ui/issues/810)) ([88ae5e5](https://github.com/DataBiosphere/findable-ui/commit/88ae5e5887b75cec3729a556bc7672c7842aa340))

## [49.2.0](https://github.com/DataBiosphere/findable-ui/compare/v49.1.0...v49.2.0) (2026-03-02)


### Features

* add href to selected toggle buttons for navigation ([#805](https://github.com/DataBiosphere/findable-ui/issues/805)) ([7bacb28](https://github.com/DataBiosphere/findable-ui/commit/7bacb280d4075bb2f403d076e14ee58d26905045))
* lift query submission into queryprovider ([#803](https://github.com/DataBiosphere/findable-ui/issues/803)) ([466780e](https://github.com/DataBiosphere/findable-ui/commit/466780e12c3218bea29b82cd9759d24334573d91))


### Bug Fixes

* use instant scroll on mount and smooth scroll on subsequent updates ([#806](https://github.com/DataBiosphere/findable-ui/issues/806)) ([30777a7](https://github.com/DataBiosphere/findable-ui/commit/30777a7338f28726959b757ffad8577890c56db0))
* use instant scroll on mount for messages panel ([#807](https://github.com/DataBiosphere/findable-ui/issues/807)) ([30777a7](https://github.com/DataBiosphere/findable-ui/commit/30777a7338f28726959b757ffad8577890c56db0))

## [49.1.0](https://github.com/DataBiosphere/findable-ui/compare/v49.0.0...v49.1.0) (2026-02-28)


### Features

* add research mode with chat-driven dataset discovery ([#778](https://github.com/DataBiosphere/findable-ui/issues/778)) ([#800](https://github.com/DataBiosphere/findable-ui/issues/800)) ([a844aaf](https://github.com/DataBiosphere/findable-ui/commit/a844aaf2927c76e80e97aa2b9dd7d1929da9bdfa))


### Bug Fixes

* improve tooltip ux with delay and better placement ([#775](https://github.com/DataBiosphere/findable-ui/issues/775)) ([#776](https://github.com/DataBiosphere/findable-ui/issues/776)) ([2d60b92](https://github.com/DataBiosphere/findable-ui/commit/2d60b927f91d28eabc8177ac81aa8fb8c8107db2))

## [49.0.0](https://github.com/DataBiosphere/findable-ui/compare/v48.1.0...v49.0.0) (2026-02-17)


### ⚠ BREAKING CHANGES

* chartview: add configurable bar sort order ([#772](https://github.com/DataBiosphere/findable-ui/issues/772)) (#773)
* remove unused filemanifesttype prop and type definitions from export components ([#767](https://github.com/DataBiosphere/findable-ui/issues/767)) (#768)

### Features

* chartview: add configurable bar sort order ([#772](https://github.com/DataBiosphere/findable-ui/issues/772)) ([#773](https://github.com/DataBiosphere/findable-ui/issues/773)) ([bea776a](https://github.com/DataBiosphere/findable-ui/commit/bea776a987a612d30a0010f29af128946f4aad48))


### Bug Fixes

* remove unused filemanifesttype prop and type definitions from export components ([#767](https://github.com/DataBiosphere/findable-ui/issues/767)) ([#768](https://github.com/DataBiosphere/findable-ui/issues/768)) ([4da929f](https://github.com/DataBiosphere/findable-ui/commit/4da929fcfd3acaccdb60f269bbffa8be033fdec3))


### Chores

* remove debug code ([#762](https://github.com/DataBiosphere/findable-ui/issues/762)) ([#765](https://github.com/DataBiosphere/findable-ui/issues/765)) ([6a6b8f5](https://github.com/DataBiosphere/findable-ui/commit/6a6b8f5087bf972397fa4104f946b41eae03a0da))


### Code Refactoring

* render null instead of empty fragment when hideTabs is true ([#770](https://github.com/DataBiosphere/findable-ui/issues/770)) ([#771](https://github.com/DataBiosphere/findable-ui/issues/771)) ([62733b7](https://github.com/DataBiosphere/findable-ui/commit/62733b7fb271fa6be4a29b7c7d545272a1c3e9ef))

## [48.1.0](https://github.com/DataBiosphere/findable-ui/compare/v48.0.0...v48.1.0) (2026-01-11)


### Features

* add debug messages to rp ([#762](https://github.com/DataBiosphere/findable-ui/issues/762)) ([#763](https://github.com/DataBiosphere/findable-ui/issues/763)) ([eb1454a](https://github.com/DataBiosphere/findable-ui/commit/eb1454a22bc27efa85e3b672330a32a775ae9763))

## [48.0.0](https://github.com/DataBiosphere/findable-ui/compare/v47.0.2...v48.0.0) (2026-01-06)


### ⚠ BREAKING CHANGES

* next.js to v15.x (step towards v16) ([#714](https://github.com/DataBiosphere/findable-ui/issues/714)) (#759)

### Features

* added facets endpoint [#737](https://github.com/DataBiosphere/findable-ui/issues/737) ([#741](https://github.com/DataBiosphere/findable-ui/issues/741)) ([c7d4445](https://github.com/DataBiosphere/findable-ui/commit/c7d444576d3c609c5212cb8cf7a18bb64f48df4d))


### Bug Fixes

* fix "window is not defined" error in usewindowresize hook ([#742](https://github.com/DataBiosphere/findable-ui/issues/742)) ([#743](https://github.com/DataBiosphere/findable-ui/issues/743)) ([44c42a2](https://github.com/DataBiosphere/findable-ui/commit/44c42a2fb7163f710ab07991a0faef1470438559))


### Chores

* add claude.md for ([#739](https://github.com/DataBiosphere/findable-ui/issues/739)) ([#740](https://github.com/DataBiosphere/findable-ui/issues/740)) ([969b484](https://github.com/DataBiosphere/findable-ui/commit/969b4844b83725128133abf83c378125a8d78880))
* next.js to v15.x (step towards v16) ([#714](https://github.com/DataBiosphere/findable-ui/issues/714)) ([#759](https://github.com/DataBiosphere/findable-ui/issues/759)) ([b312990](https://github.com/DataBiosphere/findable-ui/commit/b31299036707559f07271e38fc978ae8a513c157))
* upgrade storybook to latest version ([#733](https://github.com/DataBiosphere/findable-ui/issues/733)) ([#734](https://github.com/DataBiosphere/findable-ui/issues/734)) ([b419e22](https://github.com/DataBiosphere/findable-ui/commit/b419e2226768c6182191a0936955b7ed98cfcfc3))

## [47.0.2](https://github.com/DataBiosphere/findable-ui/compare/v47.0.1...v47.0.2) (2025-12-11)


### Chores

* remove trailing whitespace from README to trigger release ([#728](https://github.com/DataBiosphere/findable-ui/issues/728)) ([5f24174](https://github.com/DataBiosphere/findable-ui/commit/5f24174aed98fc54429e939d9b63c542f1cce0b8))

## [47.0.1](https://github.com/DataBiosphere/findable-ui/compare/v47.0.0...v47.0.1) (2025-12-11)


### Chores

* add GitHub Copilot instructions for repository ([#709](https://github.com/DataBiosphere/findable-ui/issues/709)) ([#710](https://github.com/DataBiosphere/findable-ui/issues/710)) ([e2bf4fb](https://github.com/DataBiosphere/findable-ui/commit/e2bf4fb81b46fc1376c7797141fc41a8a6029c9f))

## [47.0.0](https://github.com/DataBiosphere/findable-ui/compare/v46.1.3...v47.0.0) (2025-12-11)


### ⚠ BREAKING CHANGES

* upgrade Node.js from 20.10.0 to 22.12.0 ([#713](https://github.com/DataBiosphere/findable-ui/issues/713)) (#716)

### Chores

* update the package-lock ([#720](https://github.com/DataBiosphere/findable-ui/issues/720)) ([#721](https://github.com/DataBiosphere/findable-ui/issues/721)) ([6cf79a9](https://github.com/DataBiosphere/findable-ui/commit/6cf79a9b18ac39365b92ae041df1ab67fe825434))
* upgrade Node.js from 20.10.0 to 22.12.0 ([#713](https://github.com/DataBiosphere/findable-ui/issues/713)) ([#716](https://github.com/DataBiosphere/findable-ui/issues/716)) ([26d97dd](https://github.com/DataBiosphere/findable-ui/commit/26d97dd951c65099b5e868ead0b03205eb15235a))

## [46.1.3](https://github.com/DataBiosphere/findable-ui/compare/v46.1.2...v46.1.3) (2025-12-01)


### Chores

* bump nextjs version to fix vulnerabilities ([#704](https://github.com/DataBiosphere/findable-ui/issues/704)) ([#705](https://github.com/DataBiosphere/findable-ui/issues/705)) ([096ba35](https://github.com/DataBiosphere/findable-ui/commit/096ba35d926fe8b40b1c0b981770076355cae8ab))

## [46.1.2](https://github.com/DataBiosphere/findable-ui/compare/v46.1.1...v46.1.2) (2025-11-21)


### Bug Fixes

* bug/ui issue: horizontal table scroll triggers browser history navigation ([#702](https://github.com/DataBiosphere/findable-ui/issues/702)) ([#707](https://github.com/DataBiosphere/findable-ui/issues/707)) ([750cbf4](https://github.com/DataBiosphere/findable-ui/commit/750cbf40acd986a046e75c00fd0780dfe916542a))

## [46.1.1](https://github.com/DataBiosphere/findable-ui/compare/v46.1.0...v46.1.1) (2025-11-10)


### Bug Fixes

* column filters clear all filters does not clear all filters with initial column filters ([#699](https://github.com/DataBiosphere/findable-ui/issues/699)) ([#700](https://github.com/DataBiosphere/findable-ui/issues/700)) ([75d1c2d](https://github.com/DataBiosphere/findable-ui/commit/75d1c2d47f88a894e2e9941d7aa2228c3eef5252))

## [46.1.0](https://github.com/DataBiosphere/findable-ui/compare/v46.0.0...v46.1.0) (2025-11-03)


### Features

* update column filter adapter to render custom filter values ([#694](https://github.com/DataBiosphere/findable-ui/issues/694)) ([#695](https://github.com/DataBiosphere/findable-ui/issues/695)) ([67404e9](https://github.com/DataBiosphere/findable-ui/commit/67404e940ea7610153e8a756609cd402225fa0cc))


### Bug Fixes

* update column filter adapter to always show filter values with a zero count ([#696](https://github.com/DataBiosphere/findable-ui/issues/696)) ([#697](https://github.com/DataBiosphere/findable-ui/issues/697)) ([a693f3b](https://github.com/DataBiosphere/findable-ui/commit/a693f3bf4f84cacf5602bbbe134b7a4f611e36dc))

## [46.0.0](https://github.com/DataBiosphere/findable-ui/compare/v45.1.0...v46.0.0) (2025-10-28)


### ⚠ BREAKING CHANGES

* add get static props helper function ([#691](https://github.com/DataBiosphere/findable-ui/issues/691)) (#692)
* add helper functions remarkHeadings and rehypeSlug ([#684](https://github.com/DataBiosphere/findable-ui/issues/684)) (#685)
* add get static paths helper function ([#688](https://github.com/DataBiosphere/findable-ui/issues/688)) (#693)

### Features

* add get static paths helper function ([#688](https://github.com/DataBiosphere/findable-ui/issues/688)) ([#693](https://github.com/DataBiosphere/findable-ui/issues/693)) ([887b1d8](https://github.com/DataBiosphere/findable-ui/commit/887b1d82770ce472957e03b483aeeacb06ab8fdd))
* add get static props helper function ([#691](https://github.com/DataBiosphere/findable-ui/issues/691)) ([#692](https://github.com/DataBiosphere/findable-ui/issues/692)) ([71b2927](https://github.com/DataBiosphere/findable-ui/commit/71b2927059e5e55b6e03bda6dc87dad009533fe9))
* add helper functions remarkHeadings and rehypeSlug ([#684](https://github.com/DataBiosphere/findable-ui/issues/684)) ([#685](https://github.com/DataBiosphere/findable-ui/issues/685)) ([b130b3c](https://github.com/DataBiosphere/findable-ui/commit/b130b3c4a2527566eadcdab174c937e95338a394))
* update entity list summary component to optionally display summary label ([#679](https://github.com/DataBiosphere/findable-ui/issues/679)) ([#681](https://github.com/DataBiosphere/findable-ui/issues/681)) ([e57e366](https://github.com/DataBiosphere/findable-ui/commit/e57e3660d92e0c155f5cdb56dcd5769bfc0ca2b0))
* update outline component prop 'outline' to be optional ([#686](https://github.com/DataBiosphere/findable-ui/issues/686)) ([#687](https://github.com/DataBiosphere/findable-ui/issues/687)) ([eaba690](https://github.com/DataBiosphere/findable-ui/commit/eaba690d4277e69e88f3a6cd11d558c9e27918e6))


### Bug Fixes

* reintstate file download button component ([#667](https://github.com/DataBiosphere/findable-ui/issues/667)) ([#678](https://github.com/DataBiosphere/findable-ui/issues/678)) ([aa538a3](https://github.com/DataBiosphere/findable-ui/commit/aa538a39f64b07e02f4bc512c51c25fb1234fb89))


### Chores

* upgrade packages (minor) and fix security warnings ([#671](https://github.com/DataBiosphere/findable-ui/issues/671)) ([#673](https://github.com/DataBiosphere/findable-ui/issues/673)) ([6b067d5](https://github.com/DataBiosphere/findable-ui/commit/6b067d5e189d72253e6b39551c1ab5d49aa8126a))

## [45.1.0](https://github.com/DataBiosphere/findable-ui/compare/v45.0.0...v45.1.0) (2025-09-18)


### Features

* extend row selection feature to handle validation messages for each row ([#666](https://github.com/DataBiosphere/findable-ui/issues/666)) ([#669](https://github.com/DataBiosphere/findable-ui/issues/669)) ([04fc041](https://github.com/DataBiosphere/findable-ui/commit/04fc0411cae9f1ae9c47d8f384e599413cffe639))
* update row selection component to display disabled state ([#663](https://github.com/DataBiosphere/findable-ui/issues/663)) ([#667](https://github.com/DataBiosphere/findable-ui/issues/667)) ([c2c9fb2](https://github.com/DataBiosphere/findable-ui/commit/c2c9fb24e458858dd6d26be2be8e74f4e3e976da))
* update table row to display disabled state ([#665](https://github.com/DataBiosphere/findable-ui/issues/665)) ([#668](https://github.com/DataBiosphere/findable-ui/issues/668)) ([2c6000f](https://github.com/DataBiosphere/findable-ui/commit/2c6000f86d0066b91409032f9970284f6b4b6443))

## [45.0.0](https://github.com/DataBiosphere/findable-ui/compare/v44.0.0...v45.0.0) (2025-09-10)


### ⚠ BREAKING CHANGES

* refactor existing tabletoolbar with download button component ([#652](https://github.com/DataBiosphere/findable-ui/issues/652)) (#656)

### Features

* create download button ([#651](https://github.com/DataBiosphere/findable-ui/issues/651)) ([#655](https://github.com/DataBiosphere/findable-ui/issues/655)) ([2c4959a](https://github.com/DataBiosphere/findable-ui/commit/2c4959ac3f30e81d65466d3b3edfa559997053d6))
* create new tabletoolbar  with download button - independent of explorestate ([#653](https://github.com/DataBiosphere/findable-ui/issues/653)) ([028558a](https://github.com/DataBiosphere/findable-ui/commit/028558a3f0d7bc51da5bc30a1e847b04c41c32c0))
* create new tabletoolbar with download button - independent of explorestate ([#653](https://github.com/DataBiosphere/findable-ui/issues/653)) ([#657](https://github.com/DataBiosphere/findable-ui/issues/657)) ([028558a](https://github.com/DataBiosphere/findable-ui/commit/028558a3f0d7bc51da5bc30a1e847b04c41c32c0))
* implement tanstack custom feature to support download table data ([#650](https://github.com/DataBiosphere/findable-ui/issues/650)) ([#654](https://github.com/DataBiosphere/findable-ui/issues/654)) ([c897fbb](https://github.com/DataBiosphere/findable-ui/commit/c897fbb68003af09fe04ccbfed18ec71fe8ef5a7))
* refactor existing tabletoolbar with download button component ([#652](https://github.com/DataBiosphere/findable-ui/issues/652)) ([#656](https://github.com/DataBiosphere/findable-ui/issues/656)) ([f4d5695](https://github.com/DataBiosphere/findable-ui/commit/f4d5695c28e1f4a6d7a3df2d684d4472005f33c0))


### Code Refactoring

* align table download feature more closely with tanstack standards ([#659](https://github.com/DataBiosphere/findable-ui/issues/659)) ([#660](https://github.com/DataBiosphere/findable-ui/issues/660)) ([46d3bb3](https://github.com/DataBiosphere/findable-ui/commit/46d3bb315f8aaf4ed25c7c5c81e364d7c000f332))

## [44.0.0](https://github.com/DataBiosphere/findable-ui/compare/v43.0.0...v44.0.0) (2025-08-28)


### ⚠ BREAKING CHANGES

* configure default filter sort ([#640](https://github.com/DataBiosphere/findable-ui/issues/640)) (#643)

### Features

* configure default filter sort ([#640](https://github.com/DataBiosphere/findable-ui/issues/640)) ([#643](https://github.com/DataBiosphere/findable-ui/issues/643)) ([63be8d1](https://github.com/DataBiosphere/findable-ui/commit/63be8d1bb87e3a473385bd45f5196d1125cfb5ed))
* configure filter sort for tanstack column filtering ([#647](https://github.com/DataBiosphere/findable-ui/issues/647)) ([#648](https://github.com/DataBiosphere/findable-ui/issues/648)) ([c653a19](https://github.com/DataBiosphere/findable-ui/commit/c653a19ec4abd19a7aceafee6414d46f381c7544))
* create filter sort component ([#641](https://github.com/DataBiosphere/findable-ui/issues/641)) ([#644](https://github.com/DataBiosphere/findable-ui/issues/644)) ([7f80b7c](https://github.com/DataBiosphere/findable-ui/commit/7f80b7c2b76224cc3d6da7a435b678567bbb41c9))
* update filter sort ([#642](https://github.com/DataBiosphere/findable-ui/issues/642)) ([#645](https://github.com/DataBiosphere/findable-ui/issues/645)) ([e7470b5](https://github.com/DataBiosphere/findable-ui/commit/e7470b50d2c19e674c73e1de533559e2032516e6))

## [43.0.0](https://github.com/DataBiosphere/findable-ui/compare/v42.1.0...v43.0.0) (2025-08-19)


### ⚠ BREAKING CHANGES

* add surfacetype prop to searchallfilters ([#636](https://github.com/DataBiosphere/findable-ui/issues/636)) (#637)

### Features

* add surfacetype prop to searchallfilters ([#636](https://github.com/DataBiosphere/findable-ui/issues/636)) ([#637](https://github.com/DataBiosphere/findable-ui/issues/637)) ([026f522](https://github.com/DataBiosphere/findable-ui/commit/026f522e383dca64903b68859f10997ead191fe9))
* update columnfiltersadapter to handle grouping of column filters ([#632](https://github.com/DataBiosphere/findable-ui/issues/632)) ([#633](https://github.com/DataBiosphere/findable-ui/issues/633)) ([23c54e9](https://github.com/DataBiosphere/findable-ui/commit/23c54e99a83522d8eef4b2f4b544b3cb3367ce32))
* update columnfiltersadapter to handle range category filtering ([#634](https://github.com/DataBiosphere/findable-ui/issues/634)) ([#635](https://github.com/DataBiosphere/findable-ui/issues/635)) ([5b5a5b8](https://github.com/DataBiosphere/findable-ui/commit/5b5a5b8d36c2d847f2b97bfbb55f094f5961dbb5))

## [42.1.0](https://github.com/DataBiosphere/findable-ui/compare/v42.0.1...v42.1.0) (2025-08-13)


### Features

* create typography to css helper function ([#625](https://github.com/DataBiosphere/findable-ui/issues/625)) ([#626](https://github.com/DataBiosphere/findable-ui/issues/626)) ([2a78f7a](https://github.com/DataBiosphere/findable-ui/commit/2a78f7aa256617f9f1f058b2979849e865a668a0))


### Bug Fixes

* fix category group filter label line height ([#627](https://github.com/DataBiosphere/findable-ui/issues/627)) ([#628](https://github.com/DataBiosphere/findable-ui/issues/628)) ([3bb93ce](https://github.com/DataBiosphere/findable-ui/commit/3bb93ce6f8cd4ad316d08809626638b45e238b56))
* fix pagination summary spacing ([#623](https://github.com/DataBiosphere/findable-ui/issues/623)) ([#624](https://github.com/DataBiosphere/findable-ui/issues/624)) ([b1bfd1f](https://github.com/DataBiosphere/findable-ui/commit/b1bfd1f6c4f1a7d53524ec8d584a97b9cd1dbe83))
* revert typography theme styles ([#630](https://github.com/DataBiosphere/findable-ui/issues/630)) ([#631](https://github.com/DataBiosphere/findable-ui/issues/631)) ([e9f037b](https://github.com/DataBiosphere/findable-ui/commit/e9f037b8e5c759533f7cb491e7b080c5496f6474))

## [42.0.1](https://github.com/DataBiosphere/findable-ui/compare/v42.0.0...v42.0.1) (2025-08-12)


### Bug Fixes

* update any typography header fonts using css vars with breakpoint overrides ([#620](https://github.com/DataBiosphere/findable-ui/issues/620)) ([#621](https://github.com/DataBiosphere/findable-ui/issues/621)) ([468fb09](https://github.com/DataBiosphere/findable-ui/commit/468fb09cb367a98c20fd70949cc857ce17db2dd4))

## [42.0.0](https://github.com/DataBiosphere/findable-ui/compare/v41.2.0...v42.0.0) (2025-08-12)


### ⚠ BREAKING CHANGES

* refactor breakpoints.ts - limit public surface area ([#428](https://github.com/DataBiosphere/findable-ui/issues/428)) (#616)
* refactor components.ts - limit exposure of each component to the theme ([#427](https://github.com/DataBiosphere/findable-ui/issues/427)) (#615)
* refactor theme palette to reference css var ([#426](https://github.com/DataBiosphere/findable-ui/issues/426)) (#614)
* refactor palette.ts - limit exposure of each palette to the theme ([#425](https://github.com/DataBiosphere/findable-ui/issues/425)) (#613)
* update theme with css variable prefix value ([#608](https://github.com/DataBiosphere/findable-ui/issues/608)) (#612)
* refactor typography.ts - limit public surface area ([#422](https://github.com/DataBiosphere/findable-ui/issues/422)) (#609)

### Features

* refactor typography.ts - limit public surface area ([#422](https://github.com/DataBiosphere/findable-ui/issues/422)) ([#609](https://github.com/DataBiosphere/findable-ui/issues/609)) ([f0d3386](https://github.com/DataBiosphere/findable-ui/commit/f0d3386957e43202435af08aafe85e9005d1d1c6))


### Code Refactoring

* refactor breakpoints.ts - limit public surface area ([#428](https://github.com/DataBiosphere/findable-ui/issues/428)) ([#616](https://github.com/DataBiosphere/findable-ui/issues/616)) ([c64b874](https://github.com/DataBiosphere/findable-ui/commit/c64b8744497b3ae1b77c12a392ad8f25720eaaa5))
* refactor components.ts - limit exposure of each component to the theme ([#427](https://github.com/DataBiosphere/findable-ui/issues/427)) ([#615](https://github.com/DataBiosphere/findable-ui/issues/615)) ([d26cfb2](https://github.com/DataBiosphere/findable-ui/commit/d26cfb255e2864724fbf980b194fa2e03df8c1d1))
* refactor palette.ts - limit exposure of each palette to the theme ([#425](https://github.com/DataBiosphere/findable-ui/issues/425)) ([#613](https://github.com/DataBiosphere/findable-ui/issues/613)) ([103ad30](https://github.com/DataBiosphere/findable-ui/commit/103ad305b8bc2734d5d3e239e0f0eac527247cb7))
* refactor theme palette to reference css var ([#426](https://github.com/DataBiosphere/findable-ui/issues/426)) ([#614](https://github.com/DataBiosphere/findable-ui/issues/614)) ([2517349](https://github.com/DataBiosphere/findable-ui/commit/2517349e47cee9616b9d80964586959c9a6eb1c6))
* update theme with css variable prefix value ([#608](https://github.com/DataBiosphere/findable-ui/issues/608)) ([#612](https://github.com/DataBiosphere/findable-ui/issues/612)) ([1c25d59](https://github.com/DataBiosphere/findable-ui/commit/1c25d59a6749a6f35ce4ff540e2fe0642f2d984c))

## [41.2.0](https://github.com/DataBiosphere/findable-ui/compare/v41.1.0...v41.2.0) (2025-08-01)


### Features

* chart view - show more link for long tail charts ([#446](https://github.com/DataBiosphere/findable-ui/issues/446)) ([#606](https://github.com/DataBiosphere/findable-ui/issues/606)) ([fb035d8](https://github.com/DataBiosphere/findable-ui/commit/fb035d8bbb5ac47ef656ef7403ac271ffdb7e0af))

## [41.1.0](https://github.com/DataBiosphere/findable-ui/compare/v41.0.0...v41.1.0) (2025-07-31)


### Features

* update data dictionary column filter button size to large ([#603](https://github.com/DataBiosphere/findable-ui/issues/603)) ([#604](https://github.com/DataBiosphere/findable-ui/issues/604)) ([a1d7c76](https://github.com/DataBiosphere/findable-ui/commit/a1d7c76bad1386c7c56bbb4c5f65f9905addc71e))

## [41.0.0](https://github.com/DataBiosphere/findable-ui/compare/v40.0.0...v41.0.0) (2025-07-30)


### ⚠ BREAKING CHANGES

* create filter drawer component ([#597](https://github.com/DataBiosphere/findable-ui/issues/597)) (#598)

### Features

* add primary text to button constants ([#588](https://github.com/DataBiosphere/findable-ui/issues/588)) ([#589](https://github.com/DataBiosphere/findable-ui/issues/589)) ([2d708cc](https://github.com/DataBiosphere/findable-ui/commit/2d708cc710159f5539330509b2e6beca10b2fa88))
* create filter button component ([#592](https://github.com/DataBiosphere/findable-ui/issues/592)) ([#594](https://github.com/DataBiosphere/findable-ui/issues/594)) ([b30098a](https://github.com/DataBiosphere/findable-ui/commit/b30098a4a5f12e9dd5c5aed8526ecb8077015ac2))
* create filter drawer component ([#597](https://github.com/DataBiosphere/findable-ui/issues/597)) ([#598](https://github.com/DataBiosphere/findable-ui/issues/598)) ([8352876](https://github.com/DataBiosphere/findable-ui/commit/8352876fd1934e9d0877ce4a97c01eaf8a60c295))
* create select filter item component ([#595](https://github.com/DataBiosphere/findable-ui/issues/595)) ([#596](https://github.com/DataBiosphere/findable-ui/issues/596)) ([b63e3bb](https://github.com/DataBiosphere/findable-ui/commit/b63e3bb793396e5ec220f2f9e85097a0fdeddd52))
* make data dictionary table row-collapse for smaller viewports ([#600](https://github.com/DataBiosphere/findable-ui/issues/600)) ([#601](https://github.com/DataBiosphere/findable-ui/issues/601)) ([88d0490](https://github.com/DataBiosphere/findable-ui/commit/88d0490bc8b659020f20abb5c1abd3136829d74b))
* update data dictionary smaller viewport navigation and search bar layouts ([#583](https://github.com/DataBiosphere/findable-ui/issues/583)) ([#584](https://github.com/DataBiosphere/findable-ui/issues/584)) ([20b9a53](https://github.com/DataBiosphere/findable-ui/commit/20b9a53cdc390fe85bfdf82845e7d6964f4d0cc3))


### Code Refactoring

* columnfilter menu list prop component to be "div" rather than "ul" ([#590](https://github.com/DataBiosphere/findable-ui/issues/590)) ([#591](https://github.com/DataBiosphere/findable-ui/issues/591)) ([c504b99](https://github.com/DataBiosphere/findable-ui/commit/c504b99936b74b4f7e05b18ac69e2eef8336264d))
* drawerprovider to expose onClose via render prop ([#585](https://github.com/DataBiosphere/findable-ui/issues/585)) ([#587](https://github.com/DataBiosphere/findable-ui/issues/587)) ([2107c41](https://github.com/DataBiosphere/findable-ui/commit/2107c41545fbad344077f6c87bf1b27d2ac21a22))

## [40.0.0](https://github.com/DataBiosphere/findable-ui/compare/v39.1.0...v40.0.0) (2025-07-24)


### ⚠ BREAKING CHANGES

* upgrade next js to 14.2.30 or greater ([#568](https://github.com/DataBiosphere/findable-ui/issues/568)) (#579)

### Bug Fixes

* fix markdown rendering overflow ([#551](https://github.com/DataBiosphere/findable-ui/issues/551)) ([#580](https://github.com/DataBiosphere/findable-ui/issues/580)) ([42ce935](https://github.com/DataBiosphere/findable-ui/commit/42ce9355b10997e29648e9685622dfe04db4e625))


### Chores

* upgrade next js to 14.2.30 or greater ([#568](https://github.com/DataBiosphere/findable-ui/issues/568)) ([#579](https://github.com/DataBiosphere/findable-ui/issues/579)) ([ff88c9c](https://github.com/DataBiosphere/findable-ui/commit/ff88c9ca9479f7ae736e9794b428cc1454d81d6c))

## [39.1.0](https://github.com/DataBiosphere/findable-ui/compare/v39.0.0...v39.1.0) (2025-07-24)


### Features

* add row ids to data dictionary table for anchor link scrolling ([#576](https://github.com/DataBiosphere/findable-ui/issues/576)) ([#577](https://github.com/DataBiosphere/findable-ui/issues/577)) ([bd7d05b](https://github.com/DataBiosphere/findable-ui/commit/bd7d05b451a7d9190b92fb682d892600cde17ba2))

## [39.0.0](https://github.com/DataBiosphere/findable-ui/compare/v38.3.0...v39.0.0) (2025-07-23)


### ⚠ BREAKING CHANGES

* fix global search when a marked value is inside another HTML tag ([#539](https://github.com/DataBiosphere/findable-ui/issues/539)) (#573)

### Features

* fix global search when a marked value is inside another HTML tag ([#539](https://github.com/DataBiosphere/findable-ui/issues/539)) ([#573](https://github.com/DataBiosphere/findable-ui/issues/573)) ([7b58c24](https://github.com/DataBiosphere/findable-ui/commit/7b58c2429ba947e752358a012a6a7d545f0ffc28))

## [38.3.0](https://github.com/DataBiosphere/findable-ui/compare/v38.2.0...v38.3.0) (2025-07-22)


### Features

* add table row expansion to table components ([#569](https://github.com/DataBiosphere/findable-ui/issues/569)) ([#570](https://github.com/DataBiosphere/findable-ui/issues/570)) ([d23c5b8](https://github.com/DataBiosphere/findable-ui/commit/d23c5b8c091a899295a3005ff80d7cd297949033))

## [38.2.0](https://github.com/DataBiosphere/findable-ui/compare/v38.1.1...v38.2.0) (2025-07-11)


### Features

* add 'introduction' section to data dictionary ([#566](https://github.com/DataBiosphere/findable-ui/issues/566)) ([#567](https://github.com/DataBiosphere/findable-ui/issues/567)) ([5aeb758](https://github.com/DataBiosphere/findable-ui/commit/5aeb758792532a78fa4ec71dc0f7b3ad8c80c376))


### Bug Fixes

* align range filter toggle button styles with design ([#563](https://github.com/DataBiosphere/findable-ui/issues/563)) ([#564](https://github.com/DataBiosphere/findable-ui/issues/564)) ([1cc1ffd](https://github.com/DataBiosphere/findable-ui/commit/1cc1ffd88ae3b2f436717b494e425614412cface))

## [38.1.1](https://github.com/DataBiosphere/findable-ui/compare/v38.1.0...v38.1.1) (2025-07-09)


### Bug Fixes

* table view fails to render after switching from graph view ([#560](https://github.com/DataBiosphere/findable-ui/issues/560)) ([#561](https://github.com/DataBiosphere/findable-ui/issues/561)) ([35a2f0c](https://github.com/DataBiosphere/findable-ui/commit/35a2f0c84119f66c372750442c8b29ca93af9057))

## [38.1.0](https://github.com/DataBiosphere/findable-ui/compare/v38.0.0...v38.1.0) (2025-07-09)


### Features

* add data test id to summary ([#557](https://github.com/DataBiosphere/findable-ui/issues/557)) ([#558](https://github.com/DataBiosphere/findable-ui/issues/558)) ([cf97aa5](https://github.com/DataBiosphere/findable-ui/commit/cf97aa54a0ca70b0970ad169f8ae91d8585ccffd))

## [38.0.0](https://github.com/DataBiosphere/findable-ui/compare/v37.1.0...v38.0.0) (2025-07-09)


### ⚠ BREAKING CHANGES

* compact header and footer ([#554](https://github.com/DataBiosphere/findable-ui/issues/554)) (#555)

### Features

* compact header and footer ([#554](https://github.com/DataBiosphere/findable-ui/issues/554)) ([#555](https://github.com/DataBiosphere/findable-ui/issues/555)) ([066d3fc](https://github.com/DataBiosphere/findable-ui/commit/066d3fc4c34157d694a688dd805a8aed78eaf520))

## [37.1.0](https://github.com/DataBiosphere/findable-ui/compare/v37.0.0...v37.1.0) (2025-06-19)


### Features

* hide global filtering search bar when global filters are disabled ([#547](https://github.com/DataBiosphere/findable-ui/issues/547)) ([#548](https://github.com/DataBiosphere/findable-ui/issues/548)) ([1a392ba](https://github.com/DataBiosphere/findable-ui/commit/1a392bac3707451404365989dc3187f59c181998))

## [37.0.0](https://github.com/DataBiosphere/findable-ui/compare/v36.0.0...v37.0.0) (2025-06-19)


### ⚠ BREAKING CHANGES

* file format filter dropped from curl manifest request ([#543](https://github.com/DataBiosphere/findable-ui/issues/543)) (#544)

### Bug Fixes

* file format filter dropped from curl manifest request ([#543](https://github.com/DataBiosphere/findable-ui/issues/543)) ([#544](https://github.com/DataBiosphere/findable-ui/issues/544)) ([3169f5c](https://github.com/DataBiosphere/findable-ui/commit/3169f5ca961d1ca518b9820dc8878ad3d224a2f4))
* refactor CodeCell to use node prop instead of value string ([#540](https://github.com/DataBiosphere/findable-ui/issues/540)) ([#542](https://github.com/DataBiosphere/findable-ui/issues/542)) ([28b7fb8](https://github.com/DataBiosphere/findable-ui/commit/28b7fb8e8646ede29098f6a612b66d3ccef34bf3))

## [36.0.0](https://github.com/DataBiosphere/findable-ui/compare/v35.2.0...v36.0.0) (2025-06-18)


### ⚠ BREAKING CHANGES

* add global search to data dictionary ([#528](https://github.com/DataBiosphere/findable-ui/issues/528)) (#535)
* add provider with reducer for data dictionary state ([#505](https://github.com/DataBiosphere/findable-ui/issues/505)) (#526)

### Features

* add filter tags to data dictionary ([#529](https://github.com/DataBiosphere/findable-ui/issues/529)) ([#536](https://github.com/DataBiosphere/findable-ui/issues/536)) ([30c368d](https://github.com/DataBiosphere/findable-ui/commit/30c368d97f9dfee89f82d108e0a4622a058da53e))
* add global search to data dictionary ([#528](https://github.com/DataBiosphere/findable-ui/issues/528)) ([#535](https://github.com/DataBiosphere/findable-ui/issues/535)) ([d189f5f](https://github.com/DataBiosphere/findable-ui/commit/d189f5fe632f6949d76ac52c631ad0ea93070d56))
* add provider with reducer for data dictionary state ([#505](https://github.com/DataBiosphere/findable-ui/issues/505)) ([#526](https://github.com/DataBiosphere/findable-ui/issues/526)) ([b17f412](https://github.com/DataBiosphere/findable-ui/commit/b17f412ab0358a43fd0e5faf5d009d253bd3c5a6))
* highlight global search text in table results ([#533](https://github.com/DataBiosphere/findable-ui/issues/533)) ([#537](https://github.com/DataBiosphere/findable-ui/issues/537)) ([f9b8d24](https://github.com/DataBiosphere/findable-ui/commit/f9b8d2444ab34ad0a9aa5d4806eb0a88c7bc6d17))

## [35.2.0](https://github.com/DataBiosphere/findable-ui/compare/v35.1.0...v35.2.0) (2025-06-16)


### Features

* add table &lt;code&gt; element ([#525](https://github.com/DataBiosphere/findable-ui/issues/525)) ([#527](https://github.com/DataBiosphere/findable-ui/issues/527)) ([02cb3b6](https://github.com/DataBiosphere/findable-ui/commit/02cb3b698b25a4295fc5ea2048541869301b918f))


### Bug Fixes

* make user request project metadata by clicking the request link button ([#530](https://github.com/DataBiosphere/findable-ui/issues/530)) ([#531](https://github.com/DataBiosphere/findable-ui/issues/531)) ([b645e0f](https://github.com/DataBiosphere/findable-ui/commit/b645e0fe5604dfc7fc195f91747d4a7985b39e4d))

## [35.1.0](https://github.com/DataBiosphere/findable-ui/compare/v35.0.3...v35.1.0) (2025-06-05)


### Features

* added handling of multiple dictionaries [#423](https://github.com/DataBiosphere/findable-ui/issues/423) ([#523](https://github.com/DataBiosphere/findable-ui/issues/523)) ([212d09a](https://github.com/DataBiosphere/findable-ui/commit/212d09a55f0699a19f5a9dd9c5f917bd46de7a14))

## [35.0.3](https://github.com/DataBiosphere/findable-ui/compare/v35.0.2...v35.0.3) (2025-06-04)


### Bug Fixes

* fix catalog and feature flag state in url on page refresh ([#520](https://github.com/DataBiosphere/findable-ui/issues/520)) ([#521](https://github.com/DataBiosphere/findable-ui/issues/521)) ([4f08211](https://github.com/DataBiosphere/findable-ui/commit/4f082111837530d8f045329867b276aaeb66d389))

## [35.0.2](https://github.com/DataBiosphere/findable-ui/compare/v35.0.1...v35.0.2) (2025-06-03)


### Bug Fixes

* fix explore state entity list type error ([#517](https://github.com/DataBiosphere/findable-ui/issues/517)) ([#518](https://github.com/DataBiosphere/findable-ui/issues/518)) ([bffe1cf](https://github.com/DataBiosphere/findable-ui/commit/bffe1cf876304e848a59353c726da889c1d59f97))

## [35.0.1](https://github.com/DataBiosphere/findable-ui/compare/v35.0.0...v35.0.1) (2025-06-03)


### Code Refactoring

* linting ([#510](https://github.com/DataBiosphere/findable-ui/issues/510)) ([#515](https://github.com/DataBiosphere/findable-ui/issues/515)) ([52d69d7](https://github.com/DataBiosphere/findable-ui/commit/52d69d791358e822e29268b6f0c31555fc296608))

## [35.0.0](https://github.com/DataBiosphere/findable-ui/compare/v34.1.0...v35.0.0) (2025-06-03)


### ⚠ BREAKING CHANGES

* integrate beforepopstatebus with generic state sync for url ↔ state e.g. explore ([#510](https://github.com/DataBiosphere/findable-ui/issues/510)) (#514)

### Features

* add global 'beforepopstate' bus to intercept browser back/forward navigation ([#509](https://github.com/DataBiosphere/findable-ui/issues/509)) ([#511](https://github.com/DataBiosphere/findable-ui/issues/511)) ([0b851fd](https://github.com/DataBiosphere/findable-ui/commit/0b851fd55e29568bd498cdd3184107e4f0eea880))
* integrate beforepopstatebus with generic state sync for url ↔ state e.g. explore ([#510](https://github.com/DataBiosphere/findable-ui/issues/510)) ([#514](https://github.com/DataBiosphere/findable-ui/issues/514)) ([91f7731](https://github.com/DataBiosphere/findable-ui/commit/91f77318c5197ee43c9e690566a1032bb2301b18))

## [34.1.0](https://github.com/DataBiosphere/findable-ui/compare/v34.0.0...v34.1.0) (2025-05-29)


### Features

* entity lists do not load when page refreshes ([#506](https://github.com/DataBiosphere/findable-ui/issues/506)) ([#507](https://github.com/DataBiosphere/findable-ui/issues/507)) ([05ba8a1](https://github.com/DataBiosphere/findable-ui/commit/05ba8a17d5c94b35e35056a51d06066f337a276a))

## [34.0.0](https://github.com/DataBiosphere/findable-ui/compare/v33.0.0...v34.0.0) (2025-05-27)


### ⚠ BREAKING CHANGES

* implement required filter on data dictionary ([#497](https://github.com/DataBiosphere/findable-ui/issues/497)) (#503)

### Features

* implement required filter on data dictionary ([#497](https://github.com/DataBiosphere/findable-ui/issues/497)) ([#503](https://github.com/DataBiosphere/findable-ui/issues/503)) ([5087d0c](https://github.com/DataBiosphere/findable-ui/commit/5087d0cd0f0bab0071dc87a7e9d7894735b69512))

## [33.0.0](https://github.com/DataBiosphere/findable-ui/compare/v32.1.1...v33.0.0) (2025-05-23)


### ⚠ BREAKING CHANGES

* updated allowed annotation values #489 ([#498](https://github.com/DataBiosphere/findable-ui/issues/498))

### Features

* updated allowed annotation values [#489](https://github.com/DataBiosphere/findable-ui/issues/489) ([#498](https://github.com/DataBiosphere/findable-ui/issues/498)) ([78a6d4c](https://github.com/DataBiosphere/findable-ui/commit/78a6d4ca3bd798079ae1596078eb91ae2a1b9ab2))


### Bug Fixes

* fix incorrect labels on filters ([#499](https://github.com/DataBiosphere/findable-ui/issues/499)) ([#500](https://github.com/DataBiosphere/findable-ui/issues/500)) ([d6d85e4](https://github.com/DataBiosphere/findable-ui/commit/d6d85e4d04e2d9b6f441a9a2105a1bd31baf560f))

## [32.1.1](https://github.com/DataBiosphere/findable-ui/compare/v32.1.0...v32.1.1) (2025-05-22)


### Bug Fixes

* imports in usebeforepopstate utils ([#491](https://github.com/DataBiosphere/findable-ui/issues/491)) ([#495](https://github.com/DataBiosphere/findable-ui/issues/495)) ([b18f1e8](https://github.com/DataBiosphere/findable-ui/commit/b18f1e866709fa447483b6f8366194ede588b9c1))

## [32.1.0](https://github.com/DataBiosphere/findable-ui/compare/v32.0.1...v32.1.0) (2025-05-22)


### Features

* create controlled two-way sync of filter state ([#491](https://github.com/DataBiosphere/findable-ui/issues/491)) ([#492](https://github.com/DataBiosphere/findable-ui/issues/492)) ([094c051](https://github.com/DataBiosphere/findable-ui/commit/094c051e51463289ce647cf869cba28bce5837b5))

## [32.0.1](https://github.com/DataBiosphere/findable-ui/compare/v32.0.0...v32.0.1) (2025-05-20)


### Bug Fixes

* prevent table column def and data mismatch for client side filtering ([#484](https://github.com/DataBiosphere/findable-ui/issues/484)) ([#485](https://github.com/DataBiosphere/findable-ui/issues/485)) ([04f0ec8](https://github.com/DataBiosphere/findable-ui/commit/04f0ec8d1ac13e91c8f97d5becb58a0662f54939))
* update explorestate provider updateentityfilters action ([#486](https://github.com/DataBiosphere/findable-ui/issues/486)) ([ae16e1c](https://github.com/DataBiosphere/findable-ui/commit/ae16e1c810d629e533f287e229d783315fa37e29))
* update explorestate provider updateentityfilters action: update filters when tabvalue matches entitylisttype ([#486](https://github.com/DataBiosphere/findable-ui/issues/486)) ([#487](https://github.com/DataBiosphere/findable-ui/issues/487)) ([ae16e1c](https://github.com/DataBiosphere/findable-ui/commit/ae16e1c810d629e533f287e229d783315fa37e29))

## [32.0.0](https://github.com/DataBiosphere/findable-ui/compare/v31.0.0...v32.0.0) (2025-05-19)


### ⚠ BREAKING CHANGES

* ove rehype-raw, rehype-react, rehype-sanitize, remark-gfm, remark-rehype from dev-dependency to peer ([#481](https://github.com/DataBiosphere/findable-ui/issues/481)) (#482)

### Bug Fixes

* ove rehype-raw, rehype-react, rehype-sanitize, remark-gfm, remark-rehype from dev-dependency to peer ([#481](https://github.com/DataBiosphere/findable-ui/issues/481)) ([#482](https://github.com/DataBiosphere/findable-ui/issues/482)) ([a6dfd0f](https://github.com/DataBiosphere/findable-ui/commit/a6dfd0fa5ac9fe5e8da2bf8e83ae06868f962f95))

## [31.0.0](https://github.com/DataBiosphere/findable-ui/compare/v30.0.0...v31.0.0) (2025-05-15)


### ⚠ BREAKING CHANGES

* create data dictionary table cell for displaying markdown ([#453](https://github.com/DataBiosphere/findable-ui/issues/453)) (#480)
* make data dictionary config generic with attribute as default ([#476](https://github.com/DataBiosphere/findable-ui/issues/476)) (#477)

### Features

* create data dictionary table cell for displaying markdown ([#453](https://github.com/DataBiosphere/findable-ui/issues/453)) ([#480](https://github.com/DataBiosphere/findable-ui/issues/480)) ([4ee16e7](https://github.com/DataBiosphere/findable-ui/commit/4ee16e75e66dd56d126ed01773364d6fe5a32ab7))
* make data dictionary config generic with attribute as default ([#476](https://github.com/DataBiosphere/findable-ui/issues/476)) ([#477](https://github.com/DataBiosphere/findable-ui/issues/477)) ([723585d](https://github.com/DataBiosphere/findable-ui/commit/723585de6e6380eccd5d39f72cbc0aa6db1fc398))

## [30.0.0](https://github.com/DataBiosphere/findable-ui/compare/v29.0.2...v30.0.0) (2025-05-13)


### ⚠ BREAKING CHANGES

* create table cell for displaying links ([#468](https://github.com/DataBiosphere/findable-ui/issues/468)) (#473)
* create data dictionary chip ([#451](https://github.com/DataBiosphere/findable-ui/issues/451)) (#467)
* implement filter range in category filters ([#440](https://github.com/DataBiosphere/findable-ui/issues/440)) (#458)

### Features

* create data dictionary chip ([#451](https://github.com/DataBiosphere/findable-ui/issues/451)) ([#467](https://github.com/DataBiosphere/findable-ui/issues/467)) ([f3fa731](https://github.com/DataBiosphere/findable-ui/commit/f3fa7315c4266e00f323a466a9d49ab2a8759697))
* create table cell for displaying links ([#468](https://github.com/DataBiosphere/findable-ui/issues/468)) ([#473](https://github.com/DataBiosphere/findable-ui/issues/473)) ([ac13085](https://github.com/DataBiosphere/findable-ui/commit/ac130852f8dc8200407b2d4c640f6d2d8a871f1b))
* implement filter range in category filters ([#440](https://github.com/DataBiosphere/findable-ui/issues/440)) ([#458](https://github.com/DataBiosphere/findable-ui/issues/458)) ([70644d1](https://github.com/DataBiosphere/findable-ui/commit/70644d12609e05551ec0d276630b9b8cd686edcf))
* update data dictionary view to be full width ([#456](https://github.com/DataBiosphere/findable-ui/issues/456)) ([#465](https://github.com/DataBiosphere/findable-ui/issues/465)) ([16e98bd](https://github.com/DataBiosphere/findable-ui/commit/16e98bd9b9e9680bad532126cb760cc117d5690f))


### Bug Fixes

* fix data dictionary basiccell component to render boolean values as string ([#474](https://github.com/DataBiosphere/findable-ui/issues/474)) ([#475](https://github.com/DataBiosphere/findable-ui/issues/475)) ([d754d31](https://github.com/DataBiosphere/findable-ui/commit/d754d31929b09509e30e624edb9aae44b8114876))
* update table chipcell component interface ([#471](https://github.com/DataBiosphere/findable-ui/issues/471)) ([#472](https://github.com/DataBiosphere/findable-ui/issues/472)) ([992a0f2](https://github.com/DataBiosphere/findable-ui/commit/992a0f24d6f08dcf3fbfab545bad47816f791e11))

## [29.0.2](https://github.com/DataBiosphere/findable-ui/compare/v29.0.1...v29.0.2) (2025-05-07)


### Bug Fixes

* updated ColumnDef typing [#423](https://github.com/DataBiosphere/findable-ui/issues/423) ([#461](https://github.com/DataBiosphere/findable-ui/issues/461)) ([0b56ce8](https://github.com/DataBiosphere/findable-ui/commit/0b56ce82cb9c1247a32226e8e659ae760c7a140a))

## [29.0.1](https://github.com/DataBiosphere/findable-ui/compare/v29.0.0...v29.0.1) (2025-05-07)


### Bug Fixes

* updated optional dictionary values [#423](https://github.com/DataBiosphere/findable-ui/issues/423) ([#459](https://github.com/DataBiosphere/findable-ui/issues/459)) ([f6dbfb5](https://github.com/DataBiosphere/findable-ui/commit/f6dbfb5461541166a6f8b82ae4f5d07761e447d4))

## [29.0.0](https://github.com/DataBiosphere/findable-ui/compare/v28.0.1...v29.0.0) (2025-05-06)


### ⚠ BREAKING CHANGES

* updated data dictionary model #423 ([#454](https://github.com/DataBiosphere/findable-ui/issues/454))

### Features

* updated data dictionary model [#423](https://github.com/DataBiosphere/findable-ui/issues/423) ([#454](https://github.com/DataBiosphere/findable-ui/issues/454)) ([729da9e](https://github.com/DataBiosphere/findable-ui/commit/729da9e569addd680c2b160973f47630441d613c))

## [28.0.1](https://github.com/DataBiosphere/findable-ui/compare/v28.0.0...v28.0.1) (2025-04-30)


### Bug Fixes

* fix observable plot y-scale warning caused by numeric strings ([#449](https://github.com/DataBiosphere/findable-ui/issues/449)) ([#450](https://github.com/DataBiosphere/findable-ui/issues/450)) ([53df97a](https://github.com/DataBiosphere/findable-ui/commit/53df97a8508c822aef48aac4c71646cfddc0b605))

## [28.0.0](https://github.com/DataBiosphere/findable-ui/compare/v27.0.0...v28.0.0) (2025-04-30)


### ⚠ BREAKING CHANGES

* chart view - for client side filtering ([#447](https://github.com/DataBiosphere/findable-ui/issues/447)) (#448)

### Features

* chart view - change 'per' to 'by' in chart titles ([#442](https://github.com/DataBiosphere/findable-ui/issues/442)) ([#445](https://github.com/DataBiosphere/findable-ui/issues/445)) ([52d2cc9](https://github.com/DataBiosphere/findable-ui/commit/52d2cc94129d0c3883b2f6c6c3b6b6eeb36d995c))
* chart view add percentage to counts ([#441](https://github.com/DataBiosphere/findable-ui/issues/441)) ([#443](https://github.com/DataBiosphere/findable-ui/issues/443)) ([ca609bb](https://github.com/DataBiosphere/findable-ui/commit/ca609bba7fb6d55a2b4112ac989bed1726c72872))


### Bug Fixes

* chart view - for client side filtering ([#447](https://github.com/DataBiosphere/findable-ui/issues/447)) ([#448](https://github.com/DataBiosphere/findable-ui/issues/448)) ([d35ffb1](https://github.com/DataBiosphere/findable-ui/commit/d35ffb16aaf8fca967430f1abf1293927c6873f2))

## [27.0.0](https://github.com/DataBiosphere/findable-ui/compare/v26.0.0...v27.0.0) (2025-04-24)


### ⚠ BREAKING CHANGES

* updated column def width type #437 ([#438](https://github.com/DataBiosphere/findable-ui/issues/438))

### Bug Fixes

* updated column def width type [#437](https://github.com/DataBiosphere/findable-ui/issues/437) ([6e9bd24](https://github.com/DataBiosphere/findable-ui/commit/6e9bd247ddded8e169f68a09e3c4553692d6a979))
* updated column def width type [#437](https://github.com/DataBiosphere/findable-ui/issues/437) ([#438](https://github.com/DataBiosphere/findable-ui/issues/438)) ([6e9bd24](https://github.com/DataBiosphere/findable-ui/commit/6e9bd247ddded8e169f68a09e3c4553692d6a979))

## [26.0.0](https://github.com/DataBiosphere/findable-ui/compare/v25.1.0...v26.0.0) (2025-04-23)


### ⚠ BREAKING CHANGES

* bump nextjs version to latest in the 14 branch at least to 14.2.15 ([#431](https://github.com/DataBiosphere/findable-ui/issues/431)) (#436)
* fix duplication of component type basecomponentprops ([#420](https://github.com/DataBiosphere/findable-ui/issues/420)) (#421)
* add css shadow variables to theme ([#417](https://github.com/DataBiosphere/findable-ui/issues/417)) (#419)
* add update catalog mode filters to support a range filter ([#398](https://github.com/DataBiosphere/findable-ui/issues/398)) (#418)
* separate type exports from useexploremode hook to avoid test import issues ([#414](https://github.com/DataBiosphere/findable-ui/issues/414)) (#415)
* refactor palette.ts - limit public surface area ([#394](https://github.com/DataBiosphere/findable-ui/issues/394)) (#416)
* externalized data dictionary config #366 ([#404](https://github.com/DataBiosphere/findable-ui/issues/404))
* refactor button constants ([#405](https://github.com/DataBiosphere/findable-ui/issues/405)) (#406)

### Features

* add update catalog mode filters to support a range filter ([#398](https://github.com/DataBiosphere/findable-ui/issues/398)) ([#418](https://github.com/DataBiosphere/findable-ui/issues/418)) ([4794b91](https://github.com/DataBiosphere/findable-ui/commit/4794b91d265b679393ba19d794cfd342a4d915ec))
* chart view - sort bars by size - largest first ([#409](https://github.com/DataBiosphere/findable-ui/issues/409)) ([#411](https://github.com/DataBiosphere/findable-ui/issues/411)) ([768d068](https://github.com/DataBiosphere/findable-ui/commit/768d068924df7a120cd79f82cbb3138f64c028cb))
* chart view - update titles to show the entity type ([#412](https://github.com/DataBiosphere/findable-ui/issues/412)) ([#413](https://github.com/DataBiosphere/findable-ui/issues/413)) ([e0d9038](https://github.com/DataBiosphere/findable-ui/commit/e0d9038160ef109ce87f417fb729a6c16d0de537))
* externalized data dictionary config [#366](https://github.com/DataBiosphere/findable-ui/issues/366) ([2b986bb](https://github.com/DataBiosphere/findable-ui/commit/2b986bb0a647019f19653cb0ba758b4778f74267))
* externalized data dictionary config [#366](https://github.com/DataBiosphere/findable-ui/issues/366) ([#404](https://github.com/DataBiosphere/findable-ui/issues/404)) ([2b986bb](https://github.com/DataBiosphere/findable-ui/commit/2b986bb0a647019f19653cb0ba758b4778f74267))
* range filter component ([#397](https://github.com/DataBiosphere/findable-ui/issues/397)) ([#408](https://github.com/DataBiosphere/findable-ui/issues/408)) ([56fbc75](https://github.com/DataBiosphere/findable-ui/commit/56fbc756e4175a6c1ccdac325ecfd0603e71b0b6))
* update chart ui to make charts more compact ([#429](https://github.com/DataBiosphere/findable-ui/issues/429)) ([#430](https://github.com/DataBiosphere/findable-ui/issues/430)) ([916f004](https://github.com/DataBiosphere/findable-ui/commit/916f004fa0e78be356ac0e12edb6f4e256f51092))


### Bug Fixes

* make gridtracksize import relative ([#434](https://github.com/DataBiosphere/findable-ui/issues/434)) ([#435](https://github.com/DataBiosphere/findable-ui/issues/435)) ([8da5c47](https://github.com/DataBiosphere/findable-ui/commit/8da5c4729ea2fa4986dacf0ce07d07bdbbbc69fc))


### Chores

* bump nextjs version to latest in the 14 branch at least to 14.2.15 ([#431](https://github.com/DataBiosphere/findable-ui/issues/431)) ([#436](https://github.com/DataBiosphere/findable-ui/issues/436)) ([c60b3e8](https://github.com/DataBiosphere/findable-ui/commit/c60b3e82dc2cea513cfda6bff3de44310125fc27))


### Code Refactoring

* add css shadow variables to theme ([#417](https://github.com/DataBiosphere/findable-ui/issues/417)) ([#419](https://github.com/DataBiosphere/findable-ui/issues/419)) ([55fcfb4](https://github.com/DataBiosphere/findable-ui/commit/55fcfb4d2f7ecdcbbc9328da585a3026d42ee0b6))
* chart test ([#432](https://github.com/DataBiosphere/findable-ui/issues/432)) ([#433](https://github.com/DataBiosphere/findable-ui/issues/433)) ([8cabd60](https://github.com/DataBiosphere/findable-ui/commit/8cabd60a9fcfa679b10018d17404270b589eb091))
* fix duplication of component type basecomponentprops ([#420](https://github.com/DataBiosphere/findable-ui/issues/420)) ([#421](https://github.com/DataBiosphere/findable-ui/issues/421)) ([1096940](https://github.com/DataBiosphere/findable-ui/commit/1096940bdfbabfa0c71bc69cb22f3e1c8883844a))
* refactor button constants ([#405](https://github.com/DataBiosphere/findable-ui/issues/405)) ([#406](https://github.com/DataBiosphere/findable-ui/issues/406)) ([65681b5](https://github.com/DataBiosphere/findable-ui/commit/65681b5220bf7b9f9d9d29cbc0fd4e5447f98a70))
* refactor palette.ts - limit public surface area ([#394](https://github.com/DataBiosphere/findable-ui/issues/394)) ([#416](https://github.com/DataBiosphere/findable-ui/issues/416)) ([f2762f5](https://github.com/DataBiosphere/findable-ui/commit/f2762f58c188bbf21c17a73c00f2a7e1ed235fbd))
* separate type exports from useexploremode hook to avoid test import issues ([#414](https://github.com/DataBiosphere/findable-ui/issues/414)) ([#415](https://github.com/DataBiosphere/findable-ui/issues/415)) ([9981962](https://github.com/DataBiosphere/findable-ui/commit/9981962c614f9e064156d892903c6e2d131215d4))

## [25.1.0](https://github.com/DataBiosphere/findable-ui/compare/v25.0.0...v25.1.0) (2025-04-14)


### Features

* add test ids to key testable components ([#401](https://github.com/DataBiosphere/findable-ui/issues/401)) ([#403](https://github.com/DataBiosphere/findable-ui/issues/403)) ([99a41f8](https://github.com/DataBiosphere/findable-ui/commit/99a41f8661d0794d20b4e610a24c9fe1b8fbc4f1))


### Bug Fixes

* fix theme with deepmerge ([#399](https://github.com/DataBiosphere/findable-ui/issues/399)) ([#400](https://github.com/DataBiosphere/findable-ui/issues/400)) ([981d8f9](https://github.com/DataBiosphere/findable-ui/commit/981d8f9fb2a1acce20707d558c9880dc63af7485))

## [25.0.0](https://github.com/DataBiosphere/findable-ui/compare/v24.0.0...v25.0.0) (2025-04-11)


### ⚠ BREAKING CHANGES

* refactor filtersummary to chartview ([#395](https://github.com/DataBiosphere/findable-ui/issues/395)) (#396)
* implement filter summary view charts ([#390](https://github.com/DataBiosphere/findable-ui/issues/390)) (#391)
* add css variables to theme ([#392](https://github.com/DataBiosphere/findable-ui/issues/392)) (#393)
* implement filter summary view toggle ([#377](https://github.com/DataBiosphere/findable-ui/issues/377)) (#389)
* update mui to latest version v7 ([#373](https://github.com/DataBiosphere/findable-ui/issues/373)) (#375)

### Features

* add css variables to theme ([#392](https://github.com/DataBiosphere/findable-ui/issues/392)) ([#393](https://github.com/DataBiosphere/findable-ui/issues/393)) ([9a04974](https://github.com/DataBiosphere/findable-ui/commit/9a049749c3ecc122dc86395eca5fa544a59f885b))
* implement filter summary view charts ([#390](https://github.com/DataBiosphere/findable-ui/issues/390)) ([#391](https://github.com/DataBiosphere/findable-ui/issues/391)) ([f679a0b](https://github.com/DataBiosphere/findable-ui/commit/f679a0b3a4910ebbd270f250dbc5c6cbe75a8257))
* implement filter summary view toggle ([#377](https://github.com/DataBiosphere/findable-ui/issues/377)) ([#389](https://github.com/DataBiosphere/findable-ui/issues/389)) ([87882f2](https://github.com/DataBiosphere/findable-ui/commit/87882f2d719d6d12748a795dce97f80e89e8a2ef))
* update backpagehero props to take breadcrumbs as reactnode ([#371](https://github.com/DataBiosphere/findable-ui/issues/371)) ([#372](https://github.com/DataBiosphere/findable-ui/issues/372)) ([d53947a](https://github.com/DataBiosphere/findable-ui/commit/d53947a70d7957f19e9770d3174630bc5b402ce8))


### Bug Fixes

* add dropdownicon to muiselect default props ([#356](https://github.com/DataBiosphere/findable-ui/issues/356)) ([#384](https://github.com/DataBiosphere/findable-ui/issues/384)) ([de68df4](https://github.com/DataBiosphere/findable-ui/commit/de68df4804f58deaf4d3c8caebafbdc5f88b2884))
* fix ci test failure 'textencoder is not defined' ([#381](https://github.com/DataBiosphere/findable-ui/issues/381)) ([#382](https://github.com/DataBiosphere/findable-ui/issues/382)) ([0f301b7](https://github.com/DataBiosphere/findable-ui/commit/0f301b7176f65219d9c7484a7cb735ff8b12fdb5))
* fix Jest ESM Transformation Issue for @mui/icons-material ([#352](https://github.com/DataBiosphere/findable-ui/issues/352)) ([#353](https://github.com/DataBiosphere/findable-ui/issues/353)) ([b812371](https://github.com/DataBiosphere/findable-ui/commit/b812371ed47ecddf32b1eeec18e8e846eee52ae4))
* fix search bar position when a banner is displayed ([#369](https://github.com/DataBiosphere/findable-ui/issues/369)) ([#370](https://github.com/DataBiosphere/findable-ui/issues/370)) ([c7d476c](https://github.com/DataBiosphere/findable-ui/commit/c7d476cd4db90ecdcd77ad5da774c669b2c04e6b))
* update 'renew your account' link ([#385](https://github.com/DataBiosphere/findable-ui/issues/385)) ([#386](https://github.com/DataBiosphere/findable-ui/issues/386)) ([ecf0ce3](https://github.com/DataBiosphere/findable-ui/commit/ecf0ce346811ac3a00a64863e9397ff0bf5691c4))


### Chores

* update mui to latest version v7 ([#373](https://github.com/DataBiosphere/findable-ui/issues/373)) ([#375](https://github.com/DataBiosphere/findable-ui/issues/375)) ([b395861](https://github.com/DataBiosphere/findable-ui/commit/b395861d631fa1f744ba8d6e008baa5507e249bd))


### Code Refactoring

* refactor filtersummary to chartview ([#395](https://github.com/DataBiosphere/findable-ui/issues/395)) ([#396](https://github.com/DataBiosphere/findable-ui/issues/396)) ([458ad99](https://github.com/DataBiosphere/findable-ui/commit/458ad9915fe6e9231a3ecb2f00bde688a3305873))
* refactor list to a jsx element instead of an evaluated function ([#378](https://github.com/DataBiosphere/findable-ui/issues/378)) ([#379](https://github.com/DataBiosphere/findable-ui/issues/379)) ([4a13192](https://github.com/DataBiosphere/findable-ui/commit/4a131926d312a685eab828e125d375656ce56c52))
* remove deprecated components from index component tree ([#387](https://github.com/DataBiosphere/findable-ui/issues/387)) ([#388](https://github.com/DataBiosphere/findable-ui/issues/388)) ([9725293](https://github.com/DataBiosphere/findable-ui/commit/9725293f0320964d92141c0fe8030dffece5ae03))

## [24.0.0](https://github.com/DataBiosphere/findable-ui/compare/v23.0.0...v24.0.0) (2025-03-28)


### ⚠ BREAKING CHANGES

* fix keyvaluepairs component typography props ([#367](https://github.com/DataBiosphere/findable-ui/issues/367)) (#368)

### Features

* add 'text-heading-xsmall' to typography variants ([#361](https://github.com/DataBiosphere/findable-ui/issues/361)) ([#362](https://github.com/DataBiosphere/findable-ui/issues/362)) ([5ec4c9d](https://github.com/DataBiosphere/findable-ui/commit/5ec4c9dc42d043f8fb5f8dd13f391ac9478edac0))
* create step component ([#364](https://github.com/DataBiosphere/findable-ui/issues/364)) ([#365](https://github.com/DataBiosphere/findable-ui/issues/365)) ([ca9fdfd](https://github.com/DataBiosphere/findable-ui/commit/ca9fdfd4dd8cb54f49e53afe75358ae3b53d6243))
* create step indicator component ([#350](https://github.com/DataBiosphere/findable-ui/issues/350)) ([#351](https://github.com/DataBiosphere/findable-ui/issues/351)) ([dd40168](https://github.com/DataBiosphere/findable-ui/commit/dd401684a8ceaeca68961088ddb1924b3a5a6a4a))
* create step label component ([#360](https://github.com/DataBiosphere/findable-ui/issues/360)) ([#363](https://github.com/DataBiosphere/findable-ui/issues/363)) ([cba945c](https://github.com/DataBiosphere/findable-ui/commit/cba945ccee05e040709870287cba0d34b25e981a))


### Bug Fixes

* fix keyvaluepairs component typography props ([#367](https://github.com/DataBiosphere/findable-ui/issues/367)) ([#368](https://github.com/DataBiosphere/findable-ui/issues/368)) ([7777828](https://github.com/DataBiosphere/findable-ui/commit/7777828988d4bda2f0d5932c0f2cac931df15240))
* jest tests missing storybook annotations ([#354](https://github.com/DataBiosphere/findable-ui/issues/354)) ([#355](https://github.com/DataBiosphere/findable-ui/issues/355)) ([1ec7a72](https://github.com/DataBiosphere/findable-ui/commit/1ec7a72da225560ebbacf279a1009703d25f9e6e))


### Code Refactoring

* storybook parameters nextjs router config ([#357](https://github.com/DataBiosphere/findable-ui/issues/357)) ([#359](https://github.com/DataBiosphere/findable-ui/issues/359)) ([fc20e88](https://github.com/DataBiosphere/findable-ui/commit/fc20e886f3a14c6ed22f8f2f55b1067bfa5165f3))

## [23.0.0](https://github.com/DataBiosphere/findable-ui/compare/v22.0.0...v23.0.0) (2025-03-21)


### ⚠ BREAKING CHANGES

* create data dictionary left-hand navigation component and add dictionary layout ([#337](https://github.com/DataBiosphere/findable-ui/issues/337)) (#338)
* layoutdimensions provider and remove layout state provider ([#348](https://github.com/DataBiosphere/findable-ui/issues/348)) (#349)
* refactor outline component with new hook handling state and disabled outline item ([#346](https://github.com/DataBiosphere/findable-ui/issues/346)) (#347)
* refactor selectors into an enum and add ids to header and footer ([#341](https://github.com/DataBiosphere/findable-ui/issues/341)) (#343)
* refactor typography constants ([#339](https://github.com/DataBiosphere/findable-ui/issues/339)) (#340)

### Features

* create a new provider that returns header and footer dimensions ([#344](https://github.com/DataBiosphere/findable-ui/issues/344)) ([#345](https://github.com/DataBiosphere/findable-ui/issues/345)) ([7800842](https://github.com/DataBiosphere/findable-ui/commit/7800842b43b6e2edae926dcc26c842ccb592c407))
* create data dictionary left-hand navigation component and add dictionary layout ([#337](https://github.com/DataBiosphere/findable-ui/issues/337)) ([#338](https://github.com/DataBiosphere/findable-ui/issues/338)) ([94115b3](https://github.com/DataBiosphere/findable-ui/commit/94115b3a308f150bdeba9a9e374a9dcc510f3405))


### Bug Fixes

* layoutdimensions provider and remove layout state provider ([#348](https://github.com/DataBiosphere/findable-ui/issues/348)) ([#349](https://github.com/DataBiosphere/findable-ui/issues/349)) ([77deafe](https://github.com/DataBiosphere/findable-ui/commit/77deafe915d5a6fe42667a404d2b1f062f67cabb))


### Code Refactoring

* refactor outline component with new hook handling state and disabled outline item ([#346](https://github.com/DataBiosphere/findable-ui/issues/346)) ([#347](https://github.com/DataBiosphere/findable-ui/issues/347)) ([0d8fdba](https://github.com/DataBiosphere/findable-ui/commit/0d8fdba669c47e61d5e524274b237eed55998fd6))
* refactor selectors into an enum and add ids to header and footer ([#341](https://github.com/DataBiosphere/findable-ui/issues/341)) ([#343](https://github.com/DataBiosphere/findable-ui/issues/343)) ([71b7444](https://github.com/DataBiosphere/findable-ui/commit/71b74449330ce507f22939d7bdaf0f92af985de8))
* refactor typography constants ([#339](https://github.com/DataBiosphere/findable-ui/issues/339)) ([#340](https://github.com/DataBiosphere/findable-ui/issues/340)) ([a5632b5](https://github.com/DataBiosphere/findable-ui/commit/a5632b50d852323a0002eae7b0524378728ff081))

## [22.0.0](https://github.com/DataBiosphere/findable-ui/compare/v21.4.0...v22.0.0) (2025-03-14)


### ⚠ BREAKING CHANGES

* upgrade dependencies to resolve vulnerabilities ([#326](https://github.com/DataBiosphere/findable-ui/issues/326)) (#327)

### Features

* create data dictionary table component ([#334](https://github.com/DataBiosphere/findable-ui/issues/334)) ([#335](https://github.com/DataBiosphere/findable-ui/issues/335)) ([b5c99a6](https://github.com/DataBiosphere/findable-ui/commit/b5c99a63ce016ba7f1a26275652f1460fe022e9b))


### Bug Fixes

* add 'rel' attribute to viewsupport component props ([#328](https://github.com/DataBiosphere/findable-ui/issues/328)) ([#329](https://github.com/DataBiosphere/findable-ui/issues/329)) ([98ccf03](https://github.com/DataBiosphere/findable-ui/commit/98ccf03037e7a14f95dc290025e2ed64adcc060d))
* upgrade dependencies to resolve vulnerabilities ([#326](https://github.com/DataBiosphere/findable-ui/issues/326)) ([#327](https://github.com/DataBiosphere/findable-ui/issues/327)) ([196ee53](https://github.com/DataBiosphere/findable-ui/commit/196ee53d40c1dd9180f8eee92951c23ed135257e))

## [21.4.0](https://github.com/DataBiosphere/findable-ui/compare/v21.3.0...v21.4.0) (2025-02-28)


### Features

* added check login required for export/download [#283](https://github.com/DataBiosphere/findable-ui/issues/283) ([#324](https://github.com/DataBiosphere/findable-ui/issues/324)) ([badb6ab](https://github.com/DataBiosphere/findable-ui/commit/badb6abe9319625a7fdabfe290434a05115cc2a9))
* use anchor tags for all header and footer links ([#297](https://github.com/DataBiosphere/findable-ui/issues/297)) ([#322](https://github.com/DataBiosphere/findable-ui/issues/322)) ([95effbf](https://github.com/DataBiosphere/findable-ui/commit/95effbfcdb65d71d10141c287b34043086c261e5))

## [21.3.0](https://github.com/DataBiosphere/findable-ui/compare/v21.2.0...v21.3.0) (2025-02-14)


### Features

* add data dictionary tooltip support [#4131](https://github.com/DataBiosphere/findable-ui/issues/4131) ([#320](https://github.com/DataBiosphere/findable-ui/issues/320)) ([849e5cf](https://github.com/DataBiosphere/findable-ui/commit/849e5cf5898f71be210436863c9b10baf85a8427))

## [21.2.0](https://github.com/DataBiosphere/findable-ui/compare/v21.1.1...v21.2.0) (2025-02-12)


### Features

* create data dictionary tooltip component ([#317](https://github.com/DataBiosphere/findable-ui/issues/317)) ([#318](https://github.com/DataBiosphere/findable-ui/issues/318)) ([be4fd30](https://github.com/DataBiosphere/findable-ui/commit/be4fd30bcc2d04db230f0beefbae5ff3f7998d0b))

## [21.1.1](https://github.com/DataBiosphere/findable-ui/compare/v21.1.0...v21.1.1) (2025-01-31)


### Bug Fixes

* quote values in tsv export when they contain syntactic characters ([#314](https://github.com/DataBiosphere/findable-ui/issues/314)) ([#315](https://github.com/DataBiosphere/findable-ui/issues/315)) ([d6832a5](https://github.com/DataBiosphere/findable-ui/commit/d6832a56f5245281e635902000dcecaab62c155f))

## [21.1.0](https://github.com/DataBiosphere/findable-ui/compare/v21.0.0...v21.1.0) (2025-01-30)


### Features

* support unifying export views  [#4102](https://github.com/DataBiosphere/findable-ui/issues/4102) ([#312](https://github.com/DataBiosphere/findable-ui/issues/312)) ([cbeb6e5](https://github.com/DataBiosphere/findable-ui/commit/cbeb6e5c6c264049767c3e7a5bebe4c72e25e6b1))

## [21.0.0](https://github.com/DataBiosphere/findable-ui/compare/v20.0.0...v21.0.0) (2025-01-06)


### ⚠ BREAKING CHANGES

* update column visibility to use only tanstack api ([#307](https://github.com/DataBiosphere/findable-ui/issues/307)) (#308)

### Features

* update column visibility to use only tanstack api ([#307](https://github.com/DataBiosphere/findable-ui/issues/307)) ([#308](https://github.com/DataBiosphere/findable-ui/issues/308)) ([4baf212](https://github.com/DataBiosphere/findable-ui/commit/4baf212bf564d539b757dd82144511fc97ca7717))

## [20.0.0](https://github.com/DataBiosphere/findable-ui/compare/v19.0.0...v20.0.0) (2025-01-06)


### ⚠ BREAKING CHANGES

* remove terra functionality from authprovider into its own provider ([#178](https://github.com/DataBiosphere/findable-ui/issues/178)) (#240)

### Features

* remove terra functionality from authprovider into its own provider ([#178](https://github.com/DataBiosphere/findable-ui/issues/178)) ([#240](https://github.com/DataBiosphere/findable-ui/issues/240)) ([18b0ea8](https://github.com/DataBiosphere/findable-ui/commit/18b0ea875b0096a76e968f8578769f62fbab8804))

## [19.0.0](https://github.com/DataBiosphere/findable-ui/compare/v18.0.0...v19.0.0) (2025-01-03)


### ⚠ BREAKING CHANGES

* implement group by list ([#302](https://github.com/DataBiosphere/findable-ui/issues/302)) (#303)

### Features

* implement group by list ([#302](https://github.com/DataBiosphere/findable-ui/issues/302)) ([#303](https://github.com/DataBiosphere/findable-ui/issues/303)) ([36e4330](https://github.com/DataBiosphere/findable-ui/commit/36e433053b1c2f17ddc75964c8e8eec35440b7bd))

## [18.0.0](https://github.com/DataBiosphere/findable-ui/compare/v17.0.0...v18.0.0) (2024-12-18)


### ⚠ BREAKING CHANGES

* ensure select category value label is string and type key as unknown ([#298](https://github.com/DataBiosphere/findable-ui/issues/298)) (#299)

### Bug Fixes

* ensure select category value label is string and type key as unknown ([#298](https://github.com/DataBiosphere/findable-ui/issues/298)) ([#299](https://github.com/DataBiosphere/findable-ui/issues/299)) ([c7b5baa](https://github.com/DataBiosphere/findable-ui/commit/c7b5baae525f6e54493a2748070fa46cc36d9f67))

## [17.0.0](https://github.com/DataBiosphere/findable-ui/compare/v16.1.0...v17.0.0) (2024-12-12)


### ⚠ BREAKING CHANGES

* exports via main button don't include orphans ([#287](https://github.com/DataBiosphere/findable-ui/issues/287)) (#288)

### Features

* exports via main button don't include orphans ([#287](https://github.com/DataBiosphere/findable-ui/issues/287)) ([#288](https://github.com/DataBiosphere/findable-ui/issues/288)) ([86e3e40](https://github.com/DataBiosphere/findable-ui/commit/86e3e4047cce84a90348719c9ca7b41a3a93e4c3))

## [16.1.0](https://github.com/DataBiosphere/findable-ui/compare/v16.0.0...v16.1.0) (2024-12-12)


### Features

* allow url objects for explore links to have a path before the entity name ([#291](https://github.com/DataBiosphere/findable-ui/issues/291)) ([#292](https://github.com/DataBiosphere/findable-ui/issues/292)) ([aa63b5a](https://github.com/DataBiosphere/findable-ui/commit/aa63b5a11c79efa91360aaa6a0395810dd9e5c05))

## [16.0.0](https://github.com/DataBiosphere/findable-ui/compare/v15.0.2...v16.0.0) (2024-11-25)


### ⚠ BREAKING CHANGES

* option to add row count on tables ([#284](https://github.com/DataBiosphere/findable-ui/issues/284)) (#285)

### Features

* breadcrumbs should not inherit the new link style ([#271](https://github.com/DataBiosphere/findable-ui/issues/271)) ([#280](https://github.com/DataBiosphere/findable-ui/issues/280)) ([bae0178](https://github.com/DataBiosphere/findable-ui/commit/bae017818f3c13aea39530e9e7a1a9dd63123f1a))
* option to add row count on tables ([#284](https://github.com/DataBiosphere/findable-ui/issues/284)) ([#285](https://github.com/DataBiosphere/findable-ui/issues/285)) ([1643efb](https://github.com/DataBiosphere/findable-ui/commit/1643efbf366546509a07b1a59ba00a131f081e13))
* update contentlayout to centre content when there is no navigation ([#282](https://github.com/DataBiosphere/findable-ui/issues/282)) ([#286](https://github.com/DataBiosphere/findable-ui/issues/286)) ([798312f](https://github.com/DataBiosphere/findable-ui/commit/798312f803038d52463698caf0f415914668d4be))

## [15.0.2](https://github.com/DataBiosphere/findable-ui/compare/v15.0.1...v15.0.2) (2024-11-20)


### Bug Fixes

* centre alignment of version info and update Config Provider entity list as optional ([#275](https://github.com/DataBiosphere/findable-ui/issues/275)) ([#276](https://github.com/DataBiosphere/findable-ui/issues/276)) ([4234063](https://github.com/DataBiosphere/findable-ui/commit/4234063fe1180afde7e5195bb54faa453c190ae0))

## [15.0.1](https://github.com/DataBiosphere/findable-ui/compare/v15.0.0...v15.0.1) (2024-11-20)


### Bug Fixes

* access NEXT_PUBLIC environment variables directly from the environment ([#272](https://github.com/DataBiosphere/findable-ui/issues/272)) ([#273](https://github.com/DataBiosphere/findable-ui/issues/273)) ([0926331](https://github.com/DataBiosphere/findable-ui/commit/0926331f4dbe4c069e03789b97fa8888ebfc898a))

## [15.0.0](https://github.com/DataBiosphere/findable-ui/compare/v14.0.0...v15.0.0) (2024-11-19)


### ⚠ BREAKING CHANGES

* added file download tracking ([#260](https://github.com/DataBiosphere/findable-ui/issues/260)) (#263)

### Features

* add optional version information to footer ([#258](https://github.com/DataBiosphere/findable-ui/issues/258)) ([#265](https://github.com/DataBiosphere/findable-ui/issues/265)) ([7a245ca](https://github.com/DataBiosphere/findable-ui/commit/7a245caf8f8966da3406f04559ecbf19ad978b6e))
* added file download tracking ([#260](https://github.com/DataBiosphere/findable-ui/issues/260)) ([#263](https://github.com/DataBiosphere/findable-ui/issues/263)) ([092ad93](https://github.com/DataBiosphere/findable-ui/commit/092ad9390cff425c2bcc4a65e7212bde5acd573f))


### Bug Fixes

* add support for inclusion of orphans in verbatim PFB ([#264](https://github.com/DataBiosphere/findable-ui/issues/264)) ([#269](https://github.com/DataBiosphere/findable-ui/issues/269)) ([5f295e0](https://github.com/DataBiosphere/findable-ui/commit/5f295e0d008fb5db92b82f7ac1aa09dbbac06bbe))
* remove `console.log` from `getHeadersTableData` ([#256](https://github.com/DataBiosphere/findable-ui/issues/256)) ([#261](https://github.com/DataBiosphere/findable-ui/issues/261)) ([7a87206](https://github.com/DataBiosphere/findable-ui/commit/7a872063aac9bee7ca05c55c6dc007ca83f5df61))
* simplify release-please config and remove pat ([#267](https://github.com/DataBiosphere/findable-ui/issues/267)) ([#268](https://github.com/DataBiosphere/findable-ui/issues/268)) ([b6d3efa](https://github.com/DataBiosphere/findable-ui/commit/b6d3efab4c10a71b162df5168595e3142454d62e))

## [14.0.0](https://github.com/DataBiosphere/findable-ui/compare/v13.0.1...v14.0.0) (2024-11-05)


### ⚠ BREAKING CHANGES

* update banner components ([#253](https://github.com/DataBiosphere/findable-ui/issues/253)) (#255)
* simplify alert components ([#252](https://github.com/DataBiosphere/findable-ui/issues/252)) (#254)
* fix mui error "cannot resolve @mui/utils/getReactNodeRef" ([#242](https://github.com/DataBiosphere/findable-ui/issues/242)) (#243)

### Features

* add 'testid' prop interface ([#247](https://github.com/DataBiosphere/findable-ui/issues/247)) ([#250](https://github.com/DataBiosphere/findable-ui/issues/250)) ([1e494e0](https://github.com/DataBiosphere/findable-ui/commit/1e494e0b7279035b820dcacf16efc4d1f55d7a1e))
* added and updated index export tracking ([#222](https://github.com/DataBiosphere/findable-ui/issues/222)) ([#224](https://github.com/DataBiosphere/findable-ui/issues/224)) ([15e861d](https://github.com/DataBiosphere/findable-ui/commit/15e861de5a2411e5cbb9d24b137ef62ff48695c4))
* remove unused titlecell component ([#248](https://github.com/DataBiosphere/findable-ui/issues/248)) ([#249](https://github.com/DataBiosphere/findable-ui/issues/249)) ([51a7c4f](https://github.com/DataBiosphere/findable-ui/commit/51a7c4f8877990dd4a7fef23ddce543e4913f885))
* simplify alert components ([#252](https://github.com/DataBiosphere/findable-ui/issues/252)) ([#254](https://github.com/DataBiosphere/findable-ui/issues/254)) ([18f3e54](https://github.com/DataBiosphere/findable-ui/commit/18f3e54ef73bedd585b1c162fcabd0cbe74cc8bf))
* update banner components ([#253](https://github.com/DataBiosphere/findable-ui/issues/253)) ([#255](https://github.com/DataBiosphere/findable-ui/issues/255)) ([d9c87c7](https://github.com/DataBiosphere/findable-ui/commit/d9c87c73c7b0e018c639c98ca8100b12112afe5d))
* update mui link theme styles ([#245](https://github.com/DataBiosphere/findable-ui/issues/245)) ([#246](https://github.com/DataBiosphere/findable-ui/issues/246)) ([7f401b8](https://github.com/DataBiosphere/findable-ui/commit/7f401b8eba6c53daec2a40e825220e8506bc95b3))


### Bug Fixes

* fix cookie banner color ([#239](https://github.com/DataBiosphere/findable-ui/issues/239)) ([#251](https://github.com/DataBiosphere/findable-ui/issues/251)) ([54b2802](https://github.com/DataBiosphere/findable-ui/commit/54b2802ce83168c5f79860c2baf53c7148e19767))
* fix mui error "cannot resolve @mui/utils/getReactNodeRef" ([#242](https://github.com/DataBiosphere/findable-ui/issues/242)) ([#243](https://github.com/DataBiosphere/findable-ui/issues/243)) ([4b832ac](https://github.com/DataBiosphere/findable-ui/commit/4b832acd7b18511781ce4046df9c4e9454896991))

## [13.0.1](https://github.com/DataBiosphere/findable-ui/compare/v13.0.0...v13.0.1) (2024-10-18)


### Bug Fixes

* give release-please workflow step an id ([#235](https://github.com/DataBiosphere/findable-ui/issues/235)) ([#236](https://github.com/DataBiosphere/findable-ui/issues/236)) ([420733f](https://github.com/DataBiosphere/findable-ui/commit/420733f3d6dc51f44301b06476550f499b4ffbd3))

## [13.0.0](https://github.com/DataBiosphere/findable-ui/compare/v12.0.0...v13.0.0) (2024-10-18)


### ⚠ BREAKING CHANGES

* use ky with limited retries instead of axios ([#203](https://github.com/DataBiosphere/findable-ui/issues/203)) (#216)

### Features

* remove dry run from npm publish ([#231](https://github.com/DataBiosphere/findable-ui/issues/231)) ([#234](https://github.com/DataBiosphere/findable-ui/issues/234)) ([f44d0c3](https://github.com/DataBiosphere/findable-ui/commit/f44d0c3cb2859af6b87d33f5f6e16673db77ec52))
* use ky with limited retries instead of axios ([#203](https://github.com/DataBiosphere/findable-ui/issues/203)) ([#216](https://github.com/DataBiosphere/findable-ui/issues/216)) ([ec18080](https://github.com/DataBiosphere/findable-ui/commit/ec18080e3191f99a88e9ddec174c9f953d9e3a41))


### Bug Fixes

* add changelog to gitignore ([#232](https://github.com/DataBiosphere/findable-ui/issues/232)) ([#233](https://github.com/DataBiosphere/findable-ui/issues/233)) ([b99ba34](https://github.com/DataBiosphere/findable-ui/commit/b99ba34088199b561b38493888206ed475a209e4))
