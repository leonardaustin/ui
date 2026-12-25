# @leonardaustin/ui rulebook

Use the rule ID in a development warning to find the relevant component contract. See the [examples](https://ui.leonardaustin.com/) and the migration guides for [2.0](https://github.com/leonardaustin/ui/blob/main/dist/MIGRATING-2.0.md) and [1.0](https://github.com/leonardaustin/ui/blob/main/dist/MIGRATING-1.0.md).

**Enforcement** uses **S** for a structured slot or component, **X** for a context default, **T** for TypeScript, **W** for a development warning, **L** for ESLint or Stylelint and **D** for guidance. Each entry lists the checks and design features that support the rule. Some choices, such as whether a label describes the action, still need human judgement.

## Page layout

| ID                     | Rule                                                                                                                                                                                                                                                                                                                    | Enforcement |
| ---------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------- |
| <a id="p1"></a>P1 · R1 | Use `TablePage` outside any `Card` for a table-led route. Its framed table aligns with the toolbar at the page inset.                                                                                                                                                                                                   | S W L       |
| <a id="p2"></a>P2      | Use `Page` for a routed page. Choose a [page width](#page-widths) for the content. The library owns header spacing and margins. Sign-in routes return `AuthCard` or `AuthLayout`. A fragment may hold one page plus its overlays, including overlays in their own components. Specify `direction` on `SplitPaneLayout`. | S T W L     |
| <a id="p3"></a>P3      | Use the page title for the final breadcrumb, document title and screen-reader-only `h1`. Use `showTitle` only for titles that are content and give a reason in the ESLint disable. Give sections their own titles.                                                                                                      | S W L       |
| <a id="p4"></a>P4      | Keep the page mounted during loading, error and empty states. Use `Page.state` or `DataState` for the changing content.                                                                                                                                                                                                 | S W L       |
| <a id="p5"></a>P5      | Give `Page` a string `title` and an optional one-line `description`. Put `status` beside the current breadcrumb and use `meta` and `tabs` in the compact page bar. Use `primaryAction`, `secondaryActions` and `menu` for actions. With `showTitle` and no `tabs` or `meta`, the actions share the title’s row.         | S T W       |
| <a id="p6"></a>P6      | Group related content in `PageSection` with a required `title` and optional `description` and `actions`.                                                                                                                                                                                                                | S T L       |
| <a id="p7"></a>P7      | Nest sections and cards in reading order. The library derives heading levels from their parents.                                                                                                                                                                                                                        | X T L       |
| <a id="p8"></a>P8      | Put key metrics under the header in `MetricGrid`. Supply `items` for two to four metrics per row.                                                                                                                                                                                                                       | S W         |
| <a id="p9"></a>P9      | Use layout primitives. Specify `gap` on `Stack`, `Inline` and `Grid`, plus `columns` on `Grid`. Avoid utility classes.                                                                                                                                                                                                  | T W L       |
| <a id="p10"></a>P10    | Put deep-linked tabs in `Page.tabs` or `TablePage.tabs` in the page bar. Use `Tabs` for local panels and `Toolbar.view` for a short mode switch with up to four options.                                                                                                                                                | S D         |
| <a id="p11"></a>P11    | Omit back links. Use a parent breadcrumb for the parent view and the browser’s Back control for history. Set `crumbs` when the parent route differs from the path hierarchy.                                                                                                                                            | S W L       |
| <a id="p12"></a>P12    | Keep navigable view state in the URL: tabs, view switches, filters, search, sort, page, page size, the selected record and wizard steps. Use `useUrlState` or `useUrlTableState`. Push discrete changes; replace while typing. Keep preferences and transient overlays out of the URL.                                  | S L D       |

P12 is covered by the `ui/table-state-in-url` lint rule and the [URL state developer docs](https://ui.leonardaustin.com/components/url-state).

### Page widths

- `narrow` (36rem) for short forms.
- `default` (42rem) for ordinary content.
- `medium` (64rem) for docs and card walls with three columns.
- `wide` (80rem) for dashboards and settings.
- `extra-wide` (96rem) for card grids and wide tables.
- `ultra-wide` (120rem) for very dense data on large monitors.
- `full` only when the content must use every pixel.

## Tables

| ID                     | Rule                                                                                                                                                                                                                  | Enforcement |
| ---------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------- |
| <a id="t1"></a>T1 · R3 | Tables have a rounded frame, tinted header and row dividers. Inside a `Card`, tables are inset and share its frame. Opt into stripes with `striped`. Set `rowDividers={false}` to hide rules.                         | X L         |
| <a id="t2"></a>T2      | Declare a `kind` for every column and exactly one `primary`. Use `value` for standard kinds. A `custom` cell needs `render` and `reason`. The library handles alignment and numeric typography.                       | T W L       |
| <a id="t3"></a>T3      | Link the primary cell through `getRowHref`. Use `onRowClick` for in-place details. Primary labels underline on hover or focus. Mark interactive columns `interactive`.                                                | S T         |
| <a id="t4"></a>T4      | Supply `rowActions(row)`. One action appears inline. Multiple actions share an `xs` ghost menu at the end. Columns scroll together by default. The `pin` option is deprecated.                                        | S T         |
| <a id="t5"></a>T5      | Set `state` to `loading`, `error` or `ready`. Supply `error` and `onRetry` on failure. Keep the toolbar and header mounted while the table displays skeleton rows.                                                    | S T W L     |
| <a id="t6"></a>T6      | Supply `empty` with an icon and a title naming the resource. Set `filtered` and `emptyFiltered` for a distinct no-matches message.                                                                                    | T W         |
| <a id="t7"></a>T7      | Share one column list across `groups`. Give each group an ID, title, rows and optional count. Leave irrelevant values empty.                                                                                          | S W D       |
| <a id="t8"></a>T8      | Sortable columns always show their sort control. For paginated data, pair `sort` with `onSortChange`, update the URL with `useUrlTableState` and sort and filter on the server before pagination.                     | X T W       |
| <a id="t9"></a>T9      | Set `pagination` on `ResourceTable` or `TablePage.table` for a right-aligned offset or cursor pager. Use `PaginationBar` only for lists that aren’t tables. More than 100 rows without pagination triggers a warning. | S W L       |
| <a id="t10"></a>T10    | Pair `selection` with `getRowId` and provide `bulkActions`. The `TablePage` bulk bar hides the toolbar during selection. Without tabs, this also hides `primaryAction` in the toolbar.                                | S T W       |
| <a id="t11"></a>T11    | Name each table with `caption` or `aria-label`. `TablePage` supplies its title by default.                                                                                                                            | T W         |
| <a id="t12"></a>T12    | Use `Table` for structured markup, `variant="log"` for logs and `ProseContent` for tables within prose.                                                                                                               | S L         |
| <a id="t13"></a>T13    | Fetch from `useUrlTableState().query`; reset the page on any filter, search or sort change.                                                                                                                           | S           |
| <a id="t14"></a>T14    | Buttons in table rows use `size="xs"`.                                                                                                                                                                                | D           |

## Cards and surfaces

| ID                     | Rule                                                                                                                             | Enforcement |
| ---------------------- | -------------------------------------------------------------------------------------------------------------------------------- | ----------- |
| <a id="c1"></a>C1 · R5 | Give every `Card` a string `title` and a Lucide `icon`. Use `status`, `description`, `count` and `actions` to finish the header. | T W L       |
| <a id="c2"></a>C2      | Put actions in the card header through `actions`. Use `view` or `legend` for chart controls. Avoid nested cards (C4).            | S W         |
| <a id="c3"></a>C3      | Use `Tile` with a title, icon and `href` or `onClick` for clickable content. Never wrap a card in a link.                        | S T W L     |
| <a id="c4"></a>C4      | Avoid nested surfaces. Use a section inside a card or overlay. Tables, disclosures and alerts adapt to their parent.             | X W L       |
| <a id="c5"></a>C5      | Leave body padding and gaps to `Card`. Group related fields with `FormSection`.                                                  | T L         |
| <a id="c6"></a>C6      | Put charts in titled cards with the legend in the header.                                                                        | S D         |

## Navigation and tabs

| ID                     | Rule                                                                                                                                     | Enforcement |
| ---------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- | ----------- |
| <a id="n1"></a>N1 · R4 | Give every `Tabs` and `NavTabs` item a Lucide icon.                                                                                      | T W         |
| <a id="n2"></a>N2      | Pass numeric counts through `count`. Keep labels free of counts and use the navigation item's badge spec where available.                | T L         |
| <a id="n3"></a>N3      | Name `Tabs` and `NavTabs` with `aria-label`.                                                                                             | T W         |
| <a id="n4"></a>N4      | Include an icon on each `TopBar` and `Sidebar` navigation item.                                                                          | T W         |
| <a id="n5"></a>N5      | Navigate with `href` on a link or button. Use `LinkProvider` or `renderLink` to adapt router links and preserve normal anchor behaviour. | T W L       |
| <a id="n6"></a>N6      | Enable `AppShell` breadcrumbs, set `currentPath` and use `breadcrumbs.labels` for parents. Use `navSections` for sidebar links.          | S T W L     |
| <a id="n7"></a>N7      | Keep breadcrumbs on the left. Put product links in `topBarNavItems` on the right at `lg` and up and in the drawer below `lg`.            | S T         |
| <a id="n8"></a>N8      | `AppShell` restores focus on Back and Forward. Give custom controls a `data-focus-key` when role and name are not unique.                | X D         |

## Forms and controls

| ID                     | Rule                                                                                                                                                                                                                | Enforcement |
| ---------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------- |
| <a id="f1"></a>F1 · R2 | Put labelled filter specs in `Toolbar.filters` on the right. The toolbar supplies `kind="filter"` to `Select`. Use `search`, `view`, `summary` and `actions` for their respective controls.                         | S X T W L   |
| <a id="f2"></a>F2      | Omit synthetic “All” and “Any” options. Clear a single filter with `""` or a multiple filter with `[]`.                                                                                                             | S L         |
| <a id="f3"></a>F3      | Show active URL filters as clearable `FilterChip`s. The toolbar creates these for filter specs.                                                                                                                     | S W         |
| <a id="f4"></a>F4      | Use `Form` with `onSubmit`, `actions` and an optional `errorSummary`. Give each `FormSection` a title and one or two columns. Put labels above fields. Set `hintPlacement="below"` to put a hint under its control. | S T L       |
| <a id="f5"></a>F5      | Provide one submit action labelled with a verb and object, such as “Save order”. Add a cancel action as needed. Let `FormActions` position them. Beside a one-row filter, use `actionPlacement="inline"`.           | S W         |
| <a id="f6"></a>F6      | Name every control, including search, date, choice and range inputs. Prefer a visible label. Use `aria-label`, `aria-labelledby` or a supported `FormField` or `SettingRow` label where appropriate.                | T W L       |
| <a id="f7"></a>F7      | Group preferences in `SettingsSection`. Each `SettingRow` names its control.                                                                                                                                        | S X         |
| <a id="f8"></a>F8      | Use `RadioPill` for one choice, `ToggleGroup` or `CheckboxGroup` for multiple choices and `TimeRangePicker` for time ranges. Keep badges static.                                                                    | S T W       |
| <a id="f9"></a>F9      | Use `Select kind="field"` with a form `name` for known values, `kind="filter"` for filters and `Combobox` for remote search. Control sizing comes from context.                                                     | X T W L     |

## Dialogs, panels and actions

| ID                     | Rule                                                                                                                                                                                                                                                                                                                        | Enforcement |
| ---------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------- |
| <a id="d1"></a>D1      | Control overlays with `open` and `onOpenChange`. `Dialog` requires `actions.confirm`. On `SideSheet`, both `actions` and `confirm` are optional. `DetailPanel` takes an action array. Keep action buttons out of the body. A standalone form owns its submit action.                                                        | S T W       |
| <a id="d2"></a>D2      | Name the action, for example “Delete order”. Avoid “Confirm”. Mark destructive actions with `tone: "danger"`.                                                                                                                                                                                                               | T W         |
| <a id="d3"></a>D3      | Set `loading` while work is in progress and keep the label stable. For a busy wording, such as “Archiving…”, set `busyLabel`.                                                                                                                                                                                               | S L         |
| <a id="d4"></a>D4      | Give dangerous buttons and menu actions exactly one of `confirm` or `undo`. Destructive links and submits require confirmation. A `Dialog` can use `tone: "danger"` on `actions.confirm` without `confirm` or `undo` because the dialog is the confirmation. Focus starts on its Cancel action unless the body has a field. | T W         |
| <a id="d5"></a>D5      | Use `TablePage.detail` with `DetailPanel` to inspect a record. Set `actionPlacement="footer"` for actions below the details. Use `Dialog` for short edits and `SideSheet` for longer forms.                                                                                                                                 | S D         |
| <a id="d6"></a>D6      | Choose dialog and sheet widths via `size`. Dialog rejects `className`.                                                                                                                                                                                                                                                      | T L         |
| <a id="d7"></a>D7      | Give dialogs and sheets a `title` or `aria-label`.                                                                                                                                                                                                                                                                          | T W         |
| <a id="d13"></a>D13    | Give every titled `Dialog` and `SideSheet` a Lucide `icon`.                                                                                                                                                                                                                                                                 | T W L       |
| <a id="d14"></a>D14    | Give every `DetailPanel` a Lucide `icon`, including in `TablePage.detail`.                                                                                                                                                                                                                                                  | T W         |
| <a id="d8"></a>D8 · R6 | The built-in handle shows by default; hide it only with `showResizeHandle={false}`. The edge still supports dragging, arrow keys and double-click reset.                                                                                                                                                                    | X           |
| <a id="d9"></a>D9      | Put alert buttons in `actions`. Inside a surface the alert renders inline.                                                                                                                                                                                                                                                  | S X         |
| <a id="d10"></a>D10    | Give buttons a string label and pass icons via `icon`. With `hideLabel` the label supplies the accessible name and tooltip. Explain an unavailable action with `disabledReason`.                                                                                                                                            | X T W       |
| <a id="d11"></a>D11    | Set `variant` on standalone buttons. Action slots derive the variant. The default button size is `sm`.                                                                                                                                                                                                                      | T W L       |
| <a id="d12"></a>D12    | Limit each header, toolbar, card or dialog action group to one primary action.                                                                                                                                                                                                                                              | S W L       |

## Feedback and data states

| ID                | Rule                                                                                                                                                                            | Enforcement |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------- |
| <a id="s1"></a>S1 | Give an async region to `DataState` with `status`, a render function and `data` when ready. Provide `error` and `onRetry` for failures.                                         | S T W L     |
| <a id="s2"></a>S2 | Use `Alert` for failures, or `DataState` or `EmptyState variant="error"` with retry for failed reads. Reserve alert announcements for errors. Every `EmptyState` needs an icon. | T W L       |
| <a id="s3"></a>S3 | Preserve the layout with table and card loading states or skeletons. Reserve spinners for inline work and buttons. Name `LoadingSpinner` with `label`.                          | X T W L     |
| <a id="s4"></a>S4 | Design an `EmptyState` with an icon and title for every empty list. Use `size="inline"` in cards.                                                                               | T W L       |
| <a id="s5"></a>S5 | Trigger toasts from event handlers. Show persistent problems in an inline `Alert` or `Page.alert`.                                                                              | S D         |
| <a id="s6"></a>S6 | Use `MetricCard` for a single statistic. Set `size="sm"` for compact metrics, use one `description` and pair `bar` with `barLabel`.                                             | S T         |
| <a id="s7"></a>S7 | Give each metric a background `tone`. Pair an optional `icon` with `iconTone`. Omit `valueTone` for the primary foreground.                                                     | T W         |

## Status and colour

| ID                | Rule                                                                                                                                                                                                                                               | Enforcement |
| ----------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------- |
| <a id="k1"></a>K1 | Define each state once with `defineStatuses` and render `Status` with `of` and `value`. Keep labels and tones together.                                                                                                                            | S T W L     |
| <a id="k2"></a>K2 | Use `tone` for colour. Choose a semantic name for meaning or a palette name for a category. Use `"default"` where supported.                                                                                                                       | T W         |
| <a id="k3"></a>K3 | Give `Badge` a short categorical label and a `tone`. Put numbers in `count`. Use a control for interaction and `DateTime` for dates.                                                                                                               | T W         |
| <a id="k4"></a>K4 | Express meaning with tones. Avoid literal colours, CSS variables, utility classes and arbitrary style values.                                                                                                                                      | L           |
| <a id="k5"></a>K5 | Keep application CSS separate. Never target `.ui-*` selectors. Read `--ui-*` variables or redefine library tokens only inside theme blocks in `*.theme.css` files. Keep those files limited to theme blocks. Extend `@leonardaustin/ui/stylelint`. | L D         |

## Typography and content

| ID                | Rule                                                                                                                                                                                                                          | Enforcement |
| ----------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------- |
| <a id="y1"></a>Y1 | Use `Text` for prose and title slots for headings. Text has no `weight` prop. For a theme sample, provide `ThemePreview` with `preview` and `active`.                                                                         | T W L       |
| <a id="y2"></a>Y2 | Let text inherit size and tone from cells and metadata. Avoid `size="sm"` in a table cell.                                                                                                                                    | X W         |
| <a id="y3"></a>Y3 | Present facts as `Page.meta` or `MetadataGrid` with `variant="grid"` or `"inline"`. Keep labels separate from values.                                                                                                         | S T W       |
| <a id="y4"></a>Y4 | Put numbers in `count` and keep them out of titles and labels.                                                                                                                                                                | T L         |
| <a id="y5"></a>Y5 | Render dates with `DateTime`. Set `showTime` for timestamps, also on `date` columns, and use `EMPTY_VALUE` for missing data. A `date` column can say `emptyText="Never"` instead.                                             | S L         |
| <a id="y6"></a>Y6 | Format numbers, currency and percentages with `Num` or the matching column kind.                                                                                                                                              | S L         |
| <a id="y7"></a>Y7 | Use `List` with `ListItem` for structured rows and `ProseList` for simple text. Start a row with `leading`, such as a badge. Use `onRowClick` with `selected` for rows that select on press, with controls only in `actions`. | S T L       |
| <a id="y8"></a>Y8 | Use sentence case for titles, field labels and column headers. Preserve proper nouns.                                                                                                                                         | L           |
| <a id="y9"></a>Y9 | Place helper notes in the relevant `description` slot.                                                                                                                                                                        | S           |

## Icons

| ID                | Rule                                                                                                               | Enforcement |
| ----------------- | ------------------------------------------------------------------------------------------------------------------ | ----------- |
| <a id="i1"></a>I1 | For a Lucide icon prop, pass the component itself, such as `icon={Inbox}`. Leave sizing and colour to the library. | T W L       |
| <a id="i2"></a>I2 | Supply icons for tabs, navigation and empty states. Give `AuthCard` an icon even with a logo.                      | T W         |
| <a id="i3"></a>I3 | Give meaningful icons a `tone` and a text equivalent.                                                              | T L         |

## Charts

| ID                | Rule                                                                                                                                                                | Enforcement |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------- |
| <a id="g1"></a>G1 | Give each chart a descriptive `aria-label`. Name a `SparkLine` or mark it `aria-hidden` when decorative.                                                            | T W         |
| <a id="g2"></a>G2 | Choose `Tone` or `SeriesColor` tokens. Supply `tone` for a single measure. Multiple series can follow palette order. Keep tooltips consistent with segment colours. | T W L       |
| <a id="g3"></a>G3 | Pass data through even when empty. Set `loading` and `emptyMessage` on the chart instead of guarding it with a length check.                                        | S T L       |
| <a id="g4"></a>G4 | Label the axes of scatter and dual-axis charts with `xLabel` and `yLabel`.                                                                                          | T W         |
| <a id="g5"></a>G5 | Use `BarList` for ranked data and `TimeRangePicker` for range selection.                                                                                            | S W         |

## Accessibility

| ID                | Rule                                                                                                                                                                                                                            | Enforcement |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------- |
| <a id="a1"></a>A1 | Set `CodeBlock.label`, `QrCode`'s `aria-label`, `AudioPlayer.title`, icon-only `CopyButton.label` and `Breadcrumbs.homeLabel`. Give `TranscriptLine` an accessible name and a role of `customer`, `staff`, `agent` or `system`. | T W         |
| <a id="a2"></a>A2 | Give `StatusDot` a `label` or `aria-label` so colour is never the only cue.                                                                                                                                                     | T W         |
| <a id="a3"></a>A3 | Use library buttons, links, fields, disclosures, code blocks and metadata components in place of raw HTML. ESLint suggests a component for each tag.                                                                            | L           |

## Library-wide rules

| ID                | Rule                                                                                                                                                                                            | Enforcement   |
| ----------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------- |
| <a id="x1"></a>X1 | Use typed props. Avoid `style`, wrapper props and class overrides. Where supported, `className` is an escape hatch that warns in development and recommended lint. Report missing capabilities. | T W L         |
| <a id="x2"></a>X2 | Import the package stylesheet. Its utilities and the `cn`, `tones`, `toneClasses` and `badgeColors` helpers are private.                                                                        | T L           |
| <a id="x3"></a>X3 | Import components from `@leonardaustin/ui`. Avoid local copies or components that shadow library names. Use project import restrictions to enforce this.                                        | L (project) D |
| <a id="x4"></a>X4 | Restrict layout `as` to `div` or `section`. Use semantic components for forms, lists and headings.                                                                                              | T L           |

## Message lists and responsive controls

| ID                | Rule                                                                                                                             | Enforcement |
| ----------------- | -------------------------------------------------------------------------------------------------------------------------------- | ----------- |
| <a id="m1"></a>M1 | Use `MessageList` for message-style lists. A `TablePage` cannot keep previews and senders together on phones.                    | S D         |
| <a id="m2"></a>M2 | Open the first item on desktop with `useMasterDetail`. Show an empty-pane prompt after clearing so readers know how to continue. | S X         |
| <a id="m3"></a>M3 | Keep every action reachable without hover on touch devices. Provide a visible menu for shortcuts.                                | S D         |
| <a id="m4"></a>M4 | Give icon-only controls on narrow screens at least a 44 × 44 px target to prevent accidental taps.                               | X D         |
| <a id="m5"></a>M5 | Omit the chip and count at a filter’s `defaultValue` so only active restrictions draw attention.                                 | S X         |
