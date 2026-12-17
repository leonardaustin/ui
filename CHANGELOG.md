# Changelog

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
