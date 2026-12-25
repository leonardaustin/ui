# Changelog

## 2.6.0

- `OAuthButton` now shows “Continue with Google” with the four-colour G and Google’s light or dark colours. Custom labels still take precedence. `OAuthOptions` stacks provider buttons in one column.

## 2.5.0

- `ResourceTable` accepts `rowActionsQuiet` to show a single action as a secondary button. Danger buttons and menus stay the same.
- `ResourceTable` accepts `rowActionsPinned` to keep row actions in view while scrolling sideways, except on phones.
- `AuthCard` accepts a React element as `icon` for a logo inside the accent tile.
- Choosing the selected `Combobox` option again closes the list without firing either change callback.
- `Skeleton` bars stay visible on cards and other surfaces in every theme.
- Unselected `ToggleGroup` buttons have a clearer border, like other form controls.
- Long pages, tables and split panes in `AppShell` print to the end without the surrounding navigation.
- Stacked dialogs keep focus in the top dialog and return it to the opener even if the lower dialog closes first.
- `AppShell` accepts `brand.href` to link the name or logo in the sidebar, mobile drawer and top bar. The Public Service themes no longer underline the brand in the top bar.
- `RadioPill` draws its focus ring inside the segment in both Public Service themes.
- `ColorModeSwitch` shrinks to fit a narrow parent.
- `Masonry` accepts `layout="bricks"` to fill gaps between cards of different heights. A `MasonryItem` with `span={2}` takes two columns when they fit.
- `ThemePicker` shows the color mode switch, the themes and the accents as open choices. Each theme sets its light and dark versions together.
- `AppShell` and `TopBar` accept `showThemeControls={false}`, which hides the color mode button and theme menu on a page with its own `ThemePicker`.
- `PreviewCard` shows a working example with a title that links to its page. Its URL state stays inside the card, its links stay on the page unless its own router handles them, and keyboard users can skip past it.
- `Page` accepts `width="medium"` (64rem), and `hero.footer` for controls under the actions.
- `Card` accepts `titleHref`, which links the whole header except its controls. The title names the link.
- `PreviewFrame` accepts `padded`, which leaves space around content that isn't a whole page.
- `Masonry` uses three columns from 960px of available width. It used to stay at two until 1216px.
- An `AppShell` inside another one no longer restores focus on Back and Forward. Only the outer one does.

## 2.4.0

- `AppShell` and `Sidebar` accept `accountLinks`, shown in the account menu above Sign out, with the current page marked. The mobile drawer lists them under "Account", before the first section with `content`, or last if there is none. Search includes them unless you pass `commandItems`.
- `AppShell` and `Sidebar` accept `showAccountColorMode`, a switch in the account menu above Sign out, with sun, moon and monitor icons for light, dark and system. The marker slides to the new choice, except with reduced motion. On phones it follows the account links in the mobile drawer. It is off by default.
- `ColorModeSwitch` switches between light, dark and system. With `compact` it is the button from the top bar, which shows the current mode and moves to the next one.
- With one account, the account menu shows its name and email as text, without the "Accounts" heading, the tick or a button. `onAccountChange` is no longer called when someone picks the only account.
- The selected segment of a `RadioPill` shows a visible focus ring. It used to be the same colour as the segment. The Public Service themes keep their own focus style.
- An account menu taller than the window scrolls. Its last rows used to be out of reach.
- Escape, or following a link, in the account menu returns focus to the button that opened it. Focus used to be lost.
- In the mobile drawer, sections that hold only links keep their headings when another section has `content`. They used to merge into one list.
- The mobile drawer in `AppShell` closes when `currentPath` changes, for example after someone deletes the open item from it.
- `AppShell` accepts `commandPlaceholder`, the placeholder in Search.
- Search, `settingsPath` and `signOutPath` follow the same rules as links under `LinkProvider`: the browser opens other sites, and addresses where `resolveHref` returns `null`. They used to go to `navigate`, and a router can throw on another site. An `onNavigate` you pass still receives every address.

## 2.3.0

- A `Page` with `showTitle` and no `tabs` or `meta` puts its actions on the title's row from 40rem up. They go under the title on phones, and on wider screens when they leave it less than 16rem. They used to have a row of their own.
- `Form` accepts `actionPlacement="inline"`, which puts the submit button at the end of the fields' row, level with the inputs. It moves to its own row when it doesn't fit.
- A `Card` title takes its own line when `actions` or `view` don't fit beside it, on any screen width. It used to be squeezed.
- `Table`, `ResourceTable` and `Heatmap` captions are left-aligned with the header cells, have space above and below, and stay in view while the table scrolls sideways.
- `ToggleGroup` accepts `density="compact"`, with narrower gaps and buttons, so seven weekdays fit on one line inside a `Card` on a phone.
- The edges of empty form controls reach 3:1 contrast in every theme, on pages, cards, table rows, dialogs, side sheets and the sidebar. This covers `Checkbox`, `Radio`, `RadioPill`, `Toggle`, text, date, time and code inputs, `Select` with its filter and search field, `Combobox`, the `Slider` track and `UploadDropzone`. In Studio Dark an unticked checkbox had 1.07:1 on a hovered table row.
- Focused text fields show a 2px outline at every size. Compact ones only changed the colour of their border.
- `--control-border` now sets the resting edge of all these controls. It used to cover only the unticked checkbox and the switch when off. Each theme sets its own value, and a custom palette without one gets a mix of its `--text-primary`.

## 2.2.0

- With one overlay open over another, Tab and Shift+Tab move through the top one only. They used to get stuck between the two. This covers `Dialog`, `SideSheet`, `MobileDrawer`, `CommandPalette`, `DetailPanel` and your own `useFocusTrap`.
- `PasswordInput` shows its hint between the label and the input, as `TextInput` does. It used to sit above the label.
- A selected `ListItem` link announces itself as current. Only its list item did before.
- A `ResourceTable`, `CopyButton`, `LoadingSpinner`, `ReorderList`, `PaginationBar`, `FileInput`, `PasswordRequirements` or `Fieldset` with a hidden legend far down a page in `AppShell` no longer makes the window itself scroll.
- An overlay `DetailPanel` covers the day headers of a `Calendar` beside it.
- `AppShell` with `showSidebar={false}` and `breadcrumbs={false}` shows the brand in the top bar, before the links. The icon and name link home; a `logo` is drawn as it is. `TopBar` accepts the same `brand`.
- A `Page` holding wide code or a table no longer grows past the screen inside a flex or grid parent.
- `AppShell` navigation sections accept `content`, shown after `items`, for live lists such as recent projects. It collapses with the section, hides in the rail and appears in the mobile drawer, where following one of its links closes the drawer. List rows inside it look like navigation links.
- `ListItem` accepts an `editor`, such as a `TextInput`, that replaces its title, link and actions while someone renames the row. Focus returns to the row afterwards.
- `TitleBarSpace` keeps the top of a desktop app's window clear for its title bar and marks where people can drag the window. `AppShell`, `AuthLayout`, `ErrorBoundary`, `SplitPaneLayout`, overlays, toasts and menus start below it. Nothing moves without it.
- A `DropdownMenu` with long labels or a wide `Popover` keeps an 8px gap from both sides of a phone screen. Menu labels that don't fit end in an ellipsis.

## 2.1.0

- `disabledReason` on actions, submit actions, `Button` and menu items disables the control and explains why on hover, on focus and to screen readers. The control stays focusable.
- `Page` and `TablePage` accept a one-line `description`.
- `Card` accepts a `status` badge beside its title.
- `PaginationBar` is public, for lists that aren't tables. The `no-hand-pagination` lint rule now reports it only beside a table.
- A `Dialog` with a danger `confirm` and a `cancel` puts first focus on Cancel, unless the body has a field or you pass `initialFocusRef`.
- `busyLabel` on actions, submit actions and `Button` replaces the label while `loading`, for example “Archiving…”.
- Action buttons keep focus while `loading`.
- `StepProgress` is an ordered list with `aria-current="step"` on the current step, and phones show the current step's label. Its `ref` and event handler types now use `HTMLOListElement` instead of `HTMLDivElement`.
- A `CodeBlock` far down a page in `AppShell` no longer makes the window itself scroll.
- A focused read-only `TextInput` shows the accent border.
- `date` columns accept `showTime`, `timeZone` and `emptyText`, a word such as "Never" for a missing date.
- `hintPlacement="below"` puts a field's hint under its control, on `FormField`, `Fieldset`, `Radio.Group`, `CheckboxGroup`, `TextInput`, `PasswordInput`, `Textarea`, `TimeInput`, `Select` and `DatePartsInput`.
- `CheckboxGroup` renders `options` under one legend and reports the checked values as an array, in option order. Values without an option are kept at the end.
- `ListItem` accepts `leading` content before the title. `onRowClick` makes the whole row a button that announces `selected`.
- The `page-root` lint rule accepts `AuthLayout`, and a page beside an overlay that lives in its own component.

## 2.0.1

- An open `MobileDrawer` closes when the window grows past the breakpoint that hides it, releasing its focus trap and scroll lock.
- The v1 and v2 codemods stop before changing files when the installed TypeScript has no JavaScript compiler API, as in TypeScript 7. The message gives a command that runs them with TypeScript 6.0.
- `Select` keeps its own `label` inside a `Fieldset`.
- A single `Select`, `RadioPill`, `TimeRangePicker`, `Toolbar.view`, `Card.view` and the current page in a pager no longer call their change handler when the selected value is picked again.
- `AuthLayout` paints its glow behind its content, so a plain `Card` inside it is no longer tinted. The layout is now its own stacking context.

## 2.0.0

- `useUrlTabs` builds tab links, marks the current tab and optionally clears selected query parameters.
- `Card centerBody` centres charts without moving the header.
- `contentWidths` provides form, article and showcase widths for nested content.
- `ProseOutline` groups article links under a disclosure. `extractProseHeadings` reads simple Markdown headings.
- `AuthenticatorSetup` groups a QR code and manual key. `RecoveryCodes` offers copy and download actions.
- `MainAsideLayout compact` adds a 17.5rem supporting column on wide screens.

- Escape discards an inline `MessageComposer` draft only when its fields are unchanged. Discard still works after edits.
- `useMasterDetail` keeps the requested ID in the URL until the item is available. The demo Inbox marks the displayed email as read and clears the selection when archiving or deleting it.
- On phones, selecting all messages moves focus into the bulk actions. Only pressed message stars get the filled star styling.
- The `AppearanceSettings` font size slider keeps focus across keyboard changes.
- `SplitPaneLayout` restores the saved sidebar width after hydration.
- `onClearMoreFilters` belongs on the toolbar options for `TablePage` and `MessageList`. Standalone `ToolbarProps` no longer accepts it.
- `ResourceTable` includes the row name in log and single-action menu labels.
- `AttachmentListProps` and `PasswordInputProps` are now discriminated unions. Replace interfaces extending them with type intersections such as `type Props = PasswordInputProps & { hintId: string }`.

- `AppearanceSettings` edits themes, fonts and spacing with live feedback, save and reset actions and an optional phone preview.
- `DateTimeRangeFields` shows local end times and preserves appointment duration when changing the date or start time, including across daylight saving changes.
- `AttachmentList` accepts file items and inline downloads. Download links use the supplied file name.
- `useCopyToClipboard` shares the clipboard fallback with `CopyButton` and reports menu actions through toasts.
- `DetailPanel` caps pixel-sized overlays at the viewport width.
- `ControlSizeProvider` without props switches from compact to comfortable controls on phones.
- `OAuthOptions` groups sign-in providers below a form. `PasswordInput showRequirements` adds a live checklist.
- `ResendButton` counts down before allowing another request.

- `AuthCard` accepts `alternatives` below a divider and shares the available width between form actions. `CodeInput` uses larger digit boxes with stronger outlines. `QrCode framed` adds a rounded border outside the quiet zone, and `Grid inset` groups values such as recovery codes.

- `AuthCard` shows the title icon in an accent tile above the heading unless a logo is supplied. Forms have more room across the card, tighter field spacing and larger touch targets on phones.

- `MetricGrid mobileColumns={3}` keeps three short metrics together on phones. `ProfileHeader` follows the surrounding heading level and gives links and buttons in the full header 44px touch targets on phones.

- `ThemePreview` exposes the active selection to screen readers and accepts `size="lg"` for a taller sample.

- `AccentPicker` shares colour swatches with the theme menu. `Slider preview` shows live font size and corner radius samples. `NavTabs` now honours comfortable sizing for links and overflow controls.

- `SplitPaneLayout` accepts `sidebar` for searchable, resizable section links that become a horizontal switcher in narrow panes.

- `PageSection compactActions` keeps subtle header actions beside the title on phones when space allows.

- Use `Card centered` for introductions, `cardIcon` on `FormSection` and `SettingsSection` for a titled card, and `Tile iconPosition="top"` to pair an icon with a status badge above the title.

- A `Calendar` directly inside `Page` frames the schedule and fills the available height. Standalone `Toolbar` accepts `pickers` for visibility checklists and a `primaryAction`. `ColumnPicker` keeps the Only shortcut visible on touchscreens.

- `KanbanBoard` displays horizontally scrollable task columns with work limits, priority accents, assignees and due dates. Supply `onMove` to enable dragging between columns.

- `StackedBarChart` accepts `height="auto"` to resize with its container between 160px and 400px tall.
- `BarList` supports `layout="inline"` to align labels, bars and values in columns, stacking them below 20rem. Comfortable sizing gives interactive chart legends and table sort buttons 44px touch targets.
- `LinkTree` displays nested links with independent disclosure buttons, decorative icons and optional metadata. Trailing details can appear on hover and focus while staying visible on touchscreens.
- `Page centered` centres narrow and default-width pages within the available space.

- `Cover` and `CoverPicker` share gradient presets with `Tile.cover`. Use `Tile.footer` for attribution, `AuthorByline.meta` for inline dates and `TileGroup` for cards, list, compact and moodboard layouts.

- `TablePage.metrics` displays a `MetricGrid` above the toolbar. `ResourceTable` primary and text columns accept a per-row `description`. Set `rowActionsMenu` to keep a single action in the xs menu.
- `TablePage` accepts `mobileSize="comfortable"` for 44px controls on phones. `Status` accepts `dot` to match dotted table badges.

- `ResourceTable` log rows give messages more room, use denser spacing and group actions in an xs menu. Set `rowTone` to tint a row and use `tone` and `highlight` on primary columns to colour labels and mark matches.
- `Toolbar` supports a `toggle` beside search, with an icon button on phones. Search accepts `invalid` and `spellCheck`. Comfortable sizing gives `ColumnPicker` controls, `DropdownMenu` items and the `Select` filter clear button 44px targets. `TablePage` uses this sizing for log tables on phones.

- `Text` adds prose, base and large sizes, strikethrough and block quotations. `ProseList` supports ordered and nested items. `ListItem` accepts a `trailing` value for shortcuts and badges.
- `Accordion` and `Disclosure` support `chevronPosition="start"`. `LoadingSpinner inline` displays any size without the centered wrapper.
- Comfortable sizing gives disclosures, audio controls, transcript timestamps, alert dismissals, mobile toolbar search, tabs and numbered pagination 44px targets and keeps volume visible.

- `PasswordInput` accepts a leading `icon` alongside the reveal button. Comfortable sizing now gives `RadioPill`, `Slider` and the search and option rows in `Select` and `Combobox` 44px touch targets.
- `MessageThread` supports a per-message `subtitle` and `quickAction` when expanded. Threads directly inside `Page` use taller rows, larger body text and wider line spacing.
- `Form` supports `actionPlacement="header"`, submit actions accept `icon` and `disabled`, and `FormSection divider` separates headings from fields. Use `ProfileHeader compact` for an identity summary and `ControlSizeProvider mobileSize="comfortable"` for phone-sized touch targets.
- `MetricGrid` supports `mobileColumns={1}` for stacked cards. `Page` adds `collapseActionLabels` and download filenames for link actions. Set `PageSection divider={false}` for a compact heading above framed content.
- `ResourceTable` supports `mono` on text columns and a per-row `tone` on badge columns.
- **Breaking** — `Card`, `AuthCard`, `Tile`, `DetailPanel` and titled `Dialog` and `SideSheet` now require a Lucide `icon`. The recommended `ui/title-icon` rule checks Card, Dialog and SideSheet.
- `useMasterDetail` manages URL selection, desktop defaults, the empty pane, responsive toggle and sheet. Responsive `DetailPanel` splits allow up to 70% while leaving 320px for the list. The hook remembers the width.
- `MessageComposer` supports inline and dialog drafts with Cc/Bcc, editable quoted text and attachments. `MessageThread` can group header actions and a menu beside labels.
- `MessageThread` groups expandable messages with avatars, previews, timestamps, actions, attachments and an inline composer.
- `MessageList` adds sender avatars, a selection menu and persistent row menus with touch targets.
- `DateTime compact` and message dates accept `now` and show today's time or a date with the year only when needed.
- Single filters accept `defaultValue` in Toolbar, Select and useUrlTableState. Defaults omit chips, counts and URL parameters.
- MessageList and TablePage offer Clear filters for unmatched results. Use `emptyFiltered` to customise the state and `onClearMoreFilters` for custom controls.
- `Table`, `ResourceTable` and `TablePage` default to tinted headers and row dividers, including inside Cards. Use `striped` for alternating rows or `rowDividers={false}` to hide dividers.
- `DetailPanel` supports `actionPlacement="footer"` below the content. Inside a panel, `ProfileHeader` uses a compact layout and inline `MetadataGrid` sections align their labels.
- `TablePage` aligns its rounded table frame with the toolbar and page margins. Tables inside Cards still share the Card frame.
- Base and Studio tables preserve sentence case in sortable and plain headings. Primary names use medium-weight body text and underline on hover or focus.
- Row actions scroll with the row. One action stays inline as an `xs` button. Multiple actions share an `xs` ghost menu. Group actions also use `xs`.
- Deprecated `pin` on resource columns, header cells and body cells. Explicit pins still work. Tables no longer pin any column automatically.
- Mobile toolbar search overlays the row in place. The clear button and Escape clear the query and restore the controls.
- Glass, Studio and Public Service component styles and the Shiki foreground in Cyber Brutal Light use CSS container style queries. They require Chrome or Edge 111+, Safari 18+ or Firefox 151+. Older browsers keep the palettes and layout but lose those component styles and use the default Shiki foreground. Check that your CSS pipeline preserves `@container style(…)` rules.

- Preview all nine themes on the [Themes page](https://ui.leonardaustin.com/themes), try an accent and copy the CSS.
- K5 and Stylelint now allow theme overrides in `*.theme.css` files. Use `:root` or `.theme-*` selectors and declare only custom properties, `color-scheme` and `font-size`.
- `SettingsProvider` uses the theme’s own accent by default. Settings saved by earlier versions may already store the previous default preset (`purple`). That preset stays selected until the user picks “Theme default”. `accentColor` is now `AccentColor | undefined`. Call `setAccentColor(undefined)` to restore the theme default.
- The components index adds search, category filters, summaries and live previews. The URL keeps the search and category, and the sidebar uses the same groups.
- `Tile.preview` displays a clipped, non-interactive preview above the title.
- `AppShellNavSection.defaultCollapsed` starts a section closed unless it contains the current page.
- `PreviewFrame` accepts `theme` and `rootStyle` for an independent preview, `width="100%"` to fill the container and `height="content"` to fit the document.
- Apps that never chose a theme now default to Studio Dark or Studio Light for the active mode, replacing the unclassed Dark palette and Light respectively. This also changes the default fonts, root font size, radius, tracking and accent to Studio’s.
- Removed Dark, Light, Light Inverted, Solarized and HashiTheme. A saved preference naming a removed theme is discarded, so the app’s default for that mode applies. It uses Studio unless `initialSettings` sets another theme for that mode.
- `Disclosure` supports divided rows with a leading visual, a collapsed preview and state-dependent metadata. `Avatar` accepts `as="span"` for inline use.
- On phones, Toolbar collapses empty search and filter, action and menu labels (opt out with `collapseActionLabels={false}`), bulk actions use a compact bar and sheet icons have larger touch targets. MessageList keeps dates visible on phones and touch-only devices.
- Native search clear buttons show a pointer cursor.
- `MessageList` shows selectable threads with responsive previews and replaces dates with actions on hover or focus.
- `DateTime` supports `compact` for month and day or time alone.
- `DetailPanel` accepts `sheetWhenNarrow` for split layouts outside `TablePage` and reports the layout through `onNarrowChange`.
- `AppShell` restores focus on Back and Forward. Apps without a shell can mount `FocusRestore` inside the router.
- `Breadcrumbs` collapses intermediate links before truncating the current page and exposes the full title on hover.
- `TopBar` switches Search to an icon when the trail needs more room.
- Compact resource tables reduce cell padding on narrow screens to keep row actions in view.
- Pinned end columns gain a divider and shadow when the table overflows.
- `PageSection` stacks actions below the description on phones.
- Toasts leave room for the header and close button of an open drawer or sheet.
- `AuthLayout` sets the document title from its title or the standalone `AuthCard` heading.

- `Page` and `TablePage` use `title` for the current breadcrumb, the document title and a screen-reader heading. Use `showTitle` for article titles that belong in the content.
- `Page` and `TablePage` remove `description` and `back`, and the library removes `BackLink`. Use `crumbs` for explicit parent links.
- The compact page bar holds tabs, metadata and actions. Page status appears beside the current breadcrumb. Without tabs, `TablePage` moves `primaryAction` into the toolbar. The bulk bar hides it while rows are selected.
- `AppShell` shows product links alongside breadcrumbs and accepts a `documentTitle` formatter.
- The v2 codemod converts `back` to `crumbs`, removes `BackLink` and records removed descriptions in TODOs. The recommended ESLint config warns about visible page titles and back links. [2.0 migration guide](https://github.com/leonardaustin/ui/blob/main/dist/MIGRATING-2.0.md)
- `Toolbar` accepts `actionStatus`, a labelled status dot before its actions.
- At table widths up to 32rem, an automatic Actions column scrolls with the row instead of covering cell text. Explicitly pinned columns stay sticky.
- `Avatar` falls back to initials when its image fails to load.

## 1.1.0

- `PreviewFrame` shows responsive content in its own viewport and follows your theme.
- `LinkProvider` accepts `navigate` without a custom renderer. Use `resolveHref` to include a base path in links, including downloads and new tabs.
- When you set `topBarNavItems`, `AppShell` shows the links from `lg` instead of `md`. They remain in the drawer below `lg`.
- `Tabs` and `NavTabs` support segmented tabs. Overflow moves into More and the active tab stays visible.
- Tables support compact rows, dividers, subtle stripes and banded headers. Sort controls stay visible and selection checkboxes are centred.
- Tables right-align the last column unless it is primary, text or wrapped. `ResourceTable` right-aligns dates and accepts formatted numbers and currency with an optional `sortValue`.
- `WaterfallChart` adds a time axis, grouped lanes, retry segments and a cursor you can pin. The Charts demo links the timeline to a dependency graph.
- Charts support grid lines and bar charts support gradients. Stacked bar tooltips fit their values and heatmap headers stay centred.
- `Card` and `DependencyGraph` support dotted backgrounds. Cards can be translucent and `MetricGrid` can display a strip.
- Studio saves preset or custom accents. Focus outlines are easier to see and Studio Dark improves label contrast on filled controls.
- `DropdownMenu` keyboard navigation works with router links that don't forward refs.
- `MetricCard` no longer needs an `icon`, and values use the primary foreground unless you set `valueTone`.
- `SideSheet` no longer needs `actions`. A read-only sheet shows only its header close button.
- Inside `AuthLayout` and `AuthCard`, the form's submit button spans the full width.
- `useUrlState`, `useUrlParams` and `useUrlTableState` keep tabs, filters, search, sort, page, page size and the selected record in the URL, so Back, Forward and reload restore the view. Typing in search adds one history entry per burst. `urlCodecs` parse and format values; invalid values fall back to the default, and defaults are left out of the URL.
- `AppShell` takes `currentSearch`, and `onNavigate` receives `(path, { replace })`. `UrlStateProvider` connects a router without `AppShell`. Without either, the hooks use the browser location and history.
- The lint rule `ui/table-state-in-url` warns when a page keeps table sort, pagination, search, filters or Calendar view in `useState`.
- `Sidebar`, `AppShell`, `DetailPanel` and `SideSheet` take `showResizeHandle`. It defaults to `true`. With `false`, the grip is hidden, but the edge still resizes by dragging and with the arrow keys.
- On screens 48rem wide or narrower, the `MetricCard` background icon shrinks to the corner and no longer overlaps the label or value.
- In a `TablePage`, `DetailPanel` opens as a modal sheet below 56rem instead of squeezing the table.
- `TopBar` moves links that don't fit into More.
- `RadarChart` no longer clips long axis labels.
- `Calendar` names the view it shows when a narrow calendar falls back to a single day.
- `Treemap` labels meet WCAG AA contrast in every theme.
- `DetailPanel` and `TopBar` work where `ResizeObserver` is unavailable.
- The v1 codemod converts more Select handlers, Alert and EmptyState actions, header wrappers and DialogActions. It adds the old Button, Stack, Inline, Badge and ProgressBar defaults, removes `MetadataGrid.labelWidth` and `Card.gap`, and leaves a TODO wherever a rewrite might change behaviour.

## 1.0.1

- The sidebar keeps its saved width after a reload, even at the 140 px minimum.
- `ResourceTable` announces the table name and loading state once to screen readers, including on first render.
- A dialog's danger action now confirms on the first click or submit. Use `DialogActionsSpec` for its actions. Danger submit buttons in `FormActions` also show the correct colour.

## 1.0.0

Version 1.0 brings pages, tables and forms together under one strict React API.

- Replace `PageHeader` and `SectionHeader` with `Page` and `PageSection`. Use `TablePage` for a table-led route, `Tile` for a clickable surface and `Card` for a titled group. Each tab needs an icon.
- Give each table column a kind and mark one as primary. `ResourceTable` owns loading and empty states, pagination, grouped rows and bulk actions. Put labelled filters in `Toolbar.filters`.
- Use `Form` and `FormSection` for labelled controls. Dialogs and sheets take an actions spec. Danger actions require confirmation or undo.
- Use semantic tones and layout props in place of style overrides. Development warnings link to the rulebook. The package includes ESLint and Stylelint rules.
- To upgrade a 0.x app, run the codemod at `dist/codemods/v1.js` and follow the [migration guide](https://github.com/leonardaustin/ui/blob/main/dist/MIGRATING-1.0.md).

### Why we dropped the HTML version

We offered HTML because copying and pasting markup was the simplest way to build a page. Now that coding agents can write the code, the hard part is checking what they write. Required props and development warnings help catch mistakes, and typed components let the compiler and linter flag a poorly built page in ways that utility classes in HTML can't.

[Earlier releases](https://github.com/leonardaustin/ui/releases)
