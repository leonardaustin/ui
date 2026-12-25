# Migrating to @leonardaustin/ui 1.0

Start from a clean working tree. The codemod edits source files in place.

1. Upgrade to `@leonardaustin/ui@^1.0.0`. Install TypeScript in the consuming project if needed.
2. For TSX, combine the UI rules with `typescript-eslint` in `eslint.config.mjs`.

   ```ts
   import ui from "@leonardaustin/ui/eslint";
   import tseslint from "typescript-eslint";

   export default [...tseslint.configs.recommended, ui.configs.recommended];
   ```

   For JSX or a mix of JSX and TSX, use the same imports and scope the rules to both extensions. The TypeScript ESLint parser supports both.

   ```ts
   export default [
     {
       ...ui.configs.recommended,
       files: ["**/*.{jsx,tsx}"],
       languageOptions: { parser: tseslint.parser },
     },
   ];
   ```

3. Add this line to your AGENTS.md. “For UI work, follow `node_modules/@leonardaustin/ui/dist/AGENTS.md`.”
4. Run the command below from the package that owns your source directory.

   ```sh
   node node_modules/@leonardaustin/ui/dist/codemods/v1.js src/
   ```

   The codemod needs TypeScript 5.9 or 6.0. If your app uses TypeScript 7, run it from a temporary folder instead:

   ```sh
   npm install --prefix /tmp/ui-codemod typescript@6.0 @leonardaustin/ui@1
   node /tmp/ui-codemod/node_modules/@leonardaustin/ui/dist/codemods/v1.js src/
   ```

5. Review the diff. Run your type checker and ESLint. Search for `// TODO(ui-1.0):` and resolve one rule at a time. Exercise loading, empty, error and ready states, including keyboard navigation. Check the development console in JSX apps.
6. Address `className` warnings last. Remove design overrides and report missing library features.

## Codemod

The command follows direct imports from `@leonardaustin/ui` in JS, JSX, TS and TSX.
It understands named aliases, namespace imports and local constant arrays.

- Converts inline Select handlers with one parameter used only to read
  `event.target.value`. Leaves named handlers, nested value reads and
  handlers that use `arguments` for review.
- Adds `variant="secondary"` to standalone buttons or `variant="danger"`
  for `tone="danger"`. Flags slot buttons and dynamic tones for review.
- Combines mixed Button and ActionLink labels into a template string for
  string and number literals, identifiers, property access and templates.
  Leaves conditional labels, calls and JSX for review.
- Converts a single Button or inline ActionLink to an action spec in
  `Alert.actions` (an array) or `EmptyState.action` (one object).
  Click handlers must declare no parameters and avoid `arguments`.
  Named handlers must be local, with no variable type annotation.
- Removes `MetadataGrid.labelWidth` and `Card.gap`. Flags values other than
  `"100px"` and `"none"`, respectively.
- Adds `gap={0}` to Stack and Inline, `tone="default"` to Badge and
  `tone="accent"` to ProgressBar where omitted.
- Turns a leading PageHeader or SectionHeader into a Page or PageSection
  around the remaining children of a bare Stack, fragment or the P2 div.
  Leaves Stacks with attributes (including `gap`), Inline rows and sections
  without body content for review.
- Converts empty DialogActions in Dialog and SideSheet footers to action
  specs, preserving confirm label expressions and async callbacks.
  Leaves `cancelLabel` without `onCancel` for review.

Review TODOs, re-exports, spreads, computed options and shared data by hand.
Run your formatter and remove unused imports afterwards.

## Removed exports

| Old import                      | Use in 1.0                                                    |
| ------------------------------- | ------------------------------------------------------------- |
| PageHeader, SectionHeader       | Page or TablePage, then PageSection                           |
| ListItemLink                    | List with ListItem href                                       |
| SelectDropdown, FilterDropdown  | Select with kind="field" or a Toolbar filter                  |
| FilterButton                    | A labelled filter in Toolbar.filters                          |
| Pagination, PaginationBar       | ResourceTable pagination or TablePage table.pagination        |
| CalendarColor                   | CalendarEvent["tone"] for the event palette                   |
| ActionLink                      | Button with href and variant="link", "primary" or "secondary" |
| DialogActions                   | Dialog or SideSheet actions spec                              |
| cn                              | Stack, Inline, Grid and component props                       |
| tones, toneClasses, badgeColors | Tone, defineStatuses and tone props                           |

## Router links

Replace per-link navigation handlers with the public `LinkProvider` around your app. For example, with React Router, replace `onClick={() => navigate("/orders")}` with `href="/orders"` and install this adapter once inside the router.

```tsx
import { Link } from "react-router-dom";

import { LinkProvider } from "@leonardaustin/ui";

<LinkProvider
  renderLink={({ href, ...anchor }) => <Link to={href} {...anchor} />}
>
  <App />
</LinkProvider>;
```

The adapter handles every local UI `href`, including menu items, table links and action specs. Forward the ref, children, attributes and handlers to a real anchor so modified clicks still work. Downloads, hash-only links, external URLs and non-self targets stay native. A component's explicit `renderLink` takes precedence.

## Wrappers and prop types

`ButtonProps` is now a union. An interface cannot extend it. Use an intersection to add wrapper props while preserving the valid combinations of link, button and destructive action props.

```tsx
// Before
interface MyProps extends ButtonProps {
  trackingId: string;
}

// After
type MyProps = ButtonProps & { trackingId: string };

function TrackedButton({ trackingId, ...props }: MyProps) {
  return <Button {...props} data-tracking-id={trackingId} />;
}
```

For a wrapper that only forwards specific fields, use a type such as `Pick<ButtonProps, "loading">`. `DropdownActionItem` and `DependencyGraphProps` remain interfaces. For menu wrappers, take the item type from the menu's `items` prop to include the destructive action requirements.

For a field-only Select wrapper, replace `interface Props extends SelectProps` with `type Props = Extract<SelectProps, { kind: "field" }> & { hintId: string }`. Narrow on `kind` or `multiple` before forwarding a value and its callback.

## Pages

Examples read **before → after**. Search the headings for an ESLint diagnostic or TODO ID. The recommended config reports every rule as an error except `ui/no-classname-on-library`, which warns. Fragments show just the relevant props. Names like `rows`, `save` and `refresh` stand for your data and handlers.

### P1 · R1 · Table pages

`<Card><ResourceTable {...table} /></Card>` → `<TablePage title="Orders" table={table} />`. Give the main table the full page. A minimal replacement for a hand-built shell follows.

```tsx
<TablePage
  title="Orders"
  toolbar={{
    filters: [
      { label: "Team", options: teams, value: team, onValueChange: setTeam },
    ],
  }}
  table={{
    state: "ready",
    data: rows,
    empty: { title: "No orders", icon: Inbox },
    columns: [
      {
        key: "name",
        header: "Order",
        kind: "primary",
        value: (row) => row.name,
      },
      {
        key: "units",
        header: "Units",
        kind: "number",
        value: (row) => row.units,
      },
    ],
    getRowHref: (row) => "/orders/" + row.id,
  }}
/>
```

### P2 · Page width · ui/page-root

`<div className="max-w-2xl space-y-6"><PageHeader title="Orders" />{body}</div>` → `<Page width="default" title="Orders">{body}</Page>`. Choose `narrow` for short forms or `full` for wide content.

### P3 · One page heading

`<PageHeader title="Orders" /><h1>History</h1>` → `<Page width="default" title="Orders"><PageSection title="History">{body}</PageSection></Page>`.

#### ui/no-raw-heading

`<h1>Overview</h1>` → `<Page title="Overview" ...>`.

### P4 · Persistent header

`if (loading) return <Spinner />` → `<Page title="Orders" width="default"><DataState {...query}>{renderOrders}</DataState></Page>`. Keep retry and empty content inside the page.

### P5 · Header slots

`actions={<Button>New order</Button>}` → `primaryAction={{ label: "New order", href: "/orders/new" }}`. Use `secondaryActions`, `menu`, `status`, `meta` and `description` for the other header content.

### P6 · Sections · ui/use-page-section

`<SectionHeader title="Shipping" />{fields}` → `<PageSection title="Shipping">{fields}</PageSection>`.

### P7 · Heading levels

`<PageSection as="h4" title="Lines">` → `<PageSection title="Lines">`. Nest sections and cards where they belong in the document.

### P8 · Metrics

`<Grid>{metrics.map(renderMetric)}</Grid>` → `<MetricGrid items={metrics} />`. Supply two to four metric specs per row.

### P9 · Layout

`<div className="grid grid-cols-2 gap-4">` → `<Grid columns={2} gap={4}>`. Set `gap` on Stack and Inline too.

#### ui/no-utility-classes

`<div className="flex gap-2">` → `<Inline gap={2}>`.

### P10 · Views

`<Tabs tabs={routes} />` → `<Page tabs={links} ...>` for addressable sections. Use Tabs for local panels and `<Toolbar view={{ options, value, onValueChange }} />` for short mode switches.

### P11 · Detail navigation

`<BackLink href="/orders" />` → `<Page back={{ label: "Orders", href: "/orders" }} ...>` on detail and edit pages.

## Tables

### T1 · R3 · Embedded tables · ui/no-framed-table-in-card

`<Card flush><Table appearance="framed">` → `<Card title="Items"><Table variant="default" aria-label="Items">`. The surface supplies spacing, a tinted header and row dividers. Set `striped` for alternating rows.

### T2 · Columns · ui/column-kind

`{ key: "qty", header: "Qty", align: "right", render: r => r.qty }` → `{ key: "qty", header: "Qty", kind: "number", value: r => r.qty }`. After the automatic alignment change, replace `render` and drop `cellClassName`. Mark exactly one column `primary`. For bespoke cells supply `kind: "custom"`, `reason` and `render`.

### T3 · Row links

`render: r => <Button variant="ghost">{r.name}</Button>` → `kind: "primary", value: r => r.name` with `getRowHref={r => "/orders/" + r.id}` on the table. Use `onRowClick` for in-place details.

### T4 · Row actions

`render: r => <Button onClick={() => edit(r)}>Edit</Button>` → `rowActions={r => [{ label: "Edit", onClick: () => edit(r) }]}`. Additional actions go into the overflow menu.

### T5 · Table state

`loading={pending}` → `state={pending ? "loading" : error ? "error" : "ready"} error={error} onRetry={refresh}`. Keep the toolbar mounted.

### T6 · Empty rows

`emptyMessage="No data"` → `empty={{ icon: Inbox, title: "No orders" }}`. Add `filtered={hasFilters} emptyFiltered={{ icon: Search, title: "No matches" }}` when filtering.

### T7 · Groups

`batches.map(b => <ResourceTable data={b.rows} ... />)` → `<ResourceTable groups={batches} ... />`. Each group has `id`, `title`, `rows` and optional `count`. Share one column list and omit `data`.

### T8 · Sorting

`data={rows.sort(compare)}` → `sort={sort} onSortChange={updateQuery}`. Write `key` and `dir` to the URL and fetch sorted results. Apply filtering and sorting in the database before pagination.

### T9 · Pagination

`<Pagination page={page} />` → `pagination={{ mode: "offset", page, pageSize, total, onPageChange: setPage }}`. Move it onto ResourceTable or into TablePage's `table` object.

#### ui/no-hand-pagination

`<Button>Next page</Button>` → `pagination={{ mode: "cursor", hasNext, hasPrev, onNext, onPrev }}`.

### T10 · Selection

custom checkbox column → ResourceTable `selection` with `getRowId` for row checkboxes and a select-all header.

`render: r => <Checkbox ... />` → `getRowId={r => r.id} selection={{ selected, onChange: setSelected }} bulkActions={[{ label: "Export", onClick: exportRows }]}`. Store IDs in a Set.

### T11 · Table names

`<ResourceTable data={rows} ... />` → `<ResourceTable caption="Orders" data={rows} ... />`. Use `aria-label` for an invisible name. TablePage supplies its title.

### T12 · Table markup

`<table><tbody>` → `<Table variant="log" aria-label="Events"><TableBody>` for log rows. Use ResourceTable for structured records.

## Cards

### C1 · R5 · Titled cards · ui/card-title

`<Card header={<Text weight="semibold">Orders · {total}</Text>}>` → `<Card title="Orders" count={total}>`. Check literal titles such as “Q1 · 2024” before splitting out a count.

### C2 · Header actions

`<Card><Button onClick={refresh}>Refresh</Button>{body}</Card>` → `<Card title="Orders" actions={[{ label: "Refresh", onClick: refresh }]}>{body}</Card>`.

### C3 · Clickable cards · ui/no-card-in-link

`<Card as="button" onClick={pick}>Standard</Card>` → `<Tile title="Standard" onClick={pick} selected={active} />`. Move the cover to `media`.

### C4 · Nested surfaces · ui/no-nested-card

`<Dialog ...><Card title="Items">` → `<Dialog ...><PageSection title="Items">`. Tables, alerts and disclosures adapt to the surrounding surface.

### C5 · Spacing

`<Card gap="lg" bodyClassName="p-4">` → `<Card title="Shipping">`. Group related controls inside a FormSection.

### C6 · Legends

`<ChartLegend ... /><BarChart ... />` → `<Card title="Units" legend={[{ label: "Sold", tone: "info" }]}><BarChart ... /></Card>`.

## Navigation

### N1 · R4 · Tab icons

`{ key: "orders", label: "Orders" }` → `{ key: "orders", label: "Orders", icon: Package }`. Include `href` for NavTabs.

### N2 · Counts

`{ badge: <Badge>3</Badge> }` → `{ count: 3 }` on a NavTabs item. Unwrap JSX counts after the rename.

### N3 · Named navigation

`<Tabs tabs={tabs} />` → `<Tabs aria-label="Order details" tabs={tabs} />`. Set `aria-label` on NavTabs too.

### N4 · Navigation icons

`{ label: "Home", path: "/" }` → `{ label: "Home", path: "/", icon: House }` for TopBar and Sidebar links.

### N5 · Destinations

`<ActionLink href="/help">Help</ActionLink>` → `<Button variant="link" href="/help">Help</Button>`. For `appearance="primary"` or `appearance="secondary"`, keep the value and rename the prop to `variant`. See Router links above.

#### ui/no-navigate-onclick

`onClick={() => navigate("/orders")}` → `href="/orders"`.

### N6 · App navigation

`<nav>{links}</nav>` → `<AppShell navSections={sections} currentPath={location.pathname} ...>`. Keep route matching in your app.

## Forms and filters

### F1 · R2 · Toolbar filters · ui/filter-controls

`<Toolbar end={<FilterDropdown items={items}>Team</FilterDropdown>} />` → `<Toolbar filters={[{ label: "Team", options: teams, value: team, onValueChange: setTeam }]} />`. Convert checked menu items to `{ value, label }` data. Split legacy toolbar content across `search`, `view`, `summary`, `filters` and `actions`.

### F2 · Clearing filters · ui/no-all-sentinel

`[{ value: "all", label: "All teams" }, ...teams]` → `teams` for filters. Clear with `""` for single selection or `[]` for multiple. Remove the corresponding URL parameter and reset pagination. Field selects have no Clear action. Keep any “All” choice they need and separate shared option lists before removing it from a filter.

### F3 · Filter chips

`<Text>Team A</Text>` → `<FilterChip label="Team A" onClear={clearTeam} />`. Toolbar already creates chips for its filter specs.

### F4 · Form structure · ui/use-form

Replace `<Stack as="form" onSubmit={save}>` and hand-built field grids with a Form and titled sections.

```tsx
<Form
  onSubmit={save}
  errorSummary={message}
  actions={{
    confirm: { label: "Save order", type: "submit" },
    cancel: { label: "Cancel", onClick: close },
  }}
>
  <FormSection columns={2} title="Delivery">
    <TextInput label="City" name="city" />
    <Select
      kind="field"
      name="team"
      label="Team"
      options={teams}
      value={team}
      onValueChange={setTeam}
    />
  </FormSection>
</Form>
```

### F5 · Submit actions

`<Button type="submit">Save</Button>` → `actions={{ confirm: { label: "Save order", type: "submit" }, cancel: { label: "Cancel", onClick: close } }}` on Form. FormActions handles placement. In a dialog, put actions on the overlay and target the Form's `id` with `form: "order"` in the submit spec.

### F6 · Accessible names · ui/control-name

`<Checkbox checked={all} />` → `<Checkbox label="Select all orders" checked={all} />`. Use a visible label where possible, otherwise `aria-label` or `aria-labelledby`.

### F7 · Preferences

`<Grid><Toggle ... /></Grid>` → `<SettingsSection title="Display"><SettingRow label="Reduced motion" action={<Toggle {...motion} />} /></SettingsSection>`. The row provides the control name.

### F8 · Segmented choices

`days.map(d => <Badge selected={...} />)` → `<ToggleGroup label="Days" options={days} value={selected} onValueChange={setDays} />`. For a single choice use RadioPill.

### F9 · Select modes

`<SelectDropdown options={teams} ... />` → `<Select kind="field" name="team" label="Team" options={teams} value={team} onValueChange={setTeam} />`. Replace DOM `onChange` handlers with value callbacks. Use `searchable` for known options and Combobox for server search. Move `controlSize` to `<ControlSizeProvider size="comfortable">`.

`<FormField required>` marks the Select trigger with `aria-required`. Select has no native browser validation, so validate its value in your form.

## Dialogs and actions

### D1 · Action specs

Replace `footer={<DialogActions onConfirm={save} onCancel={close} confirmLabel="Save order" />}` with an action spec. The same shape works on SideSheet and Card's `footer`. DetailPanel takes an array of actions in its header.

```tsx
<Dialog
  title="Edit order"
  open={open}
  onOpenChange={setOpen}
  loading={saving}
  actions={{
    secondary: [{ label: "Preview", onClick: preview }],
    cancel: { label: "Cancel", onClick: close },
    confirm: { label: "Save order", onClick: save },
  }}
>
  {fields}
</Dialog>
```

### D2 · Confirm labels

`confirmLabel="Confirm"` → `confirm: { label: "Publish order", onClick: publish }`. For destructive actions add `tone: "danger"` and the protection in D4.

### D3 · Busy state · ui/no-busy-label-ternary

`<Dialog busy={saving} ...>` → `<Dialog loading={saving} ...>`. Keep the action label stable while it runs. For a busy wording, set `busyLabel`.

### D4 · Destructive actions

`<Button variant="danger" onClick={remove}>Delete</Button>` → `<Button variant="danger" tone="danger" confirm={{ title: "Delete order?", label: "Delete order" }} onClick={remove}>Delete order</Button>`. A reversible click may supply `undo={{ message: "Order removed", onUndo: restore }}` instead. Choose exactly one protection, including on menu items and danger action specs.

### D5 · Overlay choice

`<Dialog title="Order details" ...>` → `<TablePage detail={{ title: "Order details", open, onOpenChange: setOpen, children: details }} ... />`. Use Dialog for a short edit and SideSheet for a long form.

### D6 · Overlay size

`<SideSheet widthClassName="w-96" ...>` → `<SideSheet size="sm" ...>`. Choose `sm`, `md`, `lg` or `xl`.

#### ui/no-dialog-classname

`<Dialog className="max-w-xl" ...>` → `<Dialog size="md" ...>`.

### D7 · Naming overlays

`<Dialog open={open} onClose={close}>` → `<Dialog title="Edit order" open={open} onOpenChange={setOpen}>`. Use `aria-label` when a visible title is inappropriate.

### D8 · R6 · Resize handles

`<SideSheet ...><MyGrip />{form}</SideSheet>` → `<SideSheet resizable ...>{form}</SideSheet>`. Resizable panels include a visible keyboard handle.

### D9 · Alert actions

`<Alert type="error">Offline<Button ... /></Alert>` → `<Alert tone="danger" actions={[{ label: "Retry", onClick: refresh }]}>Offline</Alert>`.

### D10 · Icon buttons

`<Button><Plus /></Button>` → `<Button variant="secondary" icon={Plus} hideLabel>Add order</Button>`. The string supplies the name and tooltip.

### D11 · Standalone variants · ui/button-variant

`<Button size="sm">Refresh</Button>` → `<Button variant="secondary">Refresh</Button>`. The default size is now `sm`.

### D12 · Primary action · ui/one-primary-action

`actions={<><Button ... /><Button ... /></>}` → `primaryAction={createOrder} secondaryActions={[exportOrders]}` on Page. Let slots choose variants.

## Feedback and data states

### S1 · Async content · ui/no-ternary-loading

`pending ? spinner : error ? failure : body` → `<DataState {...query}>{renderOrders}</DataState>`. Build the query props from the request result.

```tsx
const query = pending
  ? ({ status: "loading" } as const)
  : error
    ? ({ status: "error", error, onRetry: refresh } as const)
    : ({ status: "ready", data: rows } as const);
```

### S2 · Errors

`<Text role="alert">Offline</Text>` → `<Alert tone="danger">Offline</Alert>`. Use a retryable error state for failed reads.

#### ui/no-error-empty-state

`<EmptyState title="Failed to load" />` → `<EmptyState icon={CircleAlert} title="Orders unavailable" variant="error" onRetry={refresh} />`.

### S3 · Loading

`pending ? <LoadingSpinner /> : card` → `<Card title="Orders" loading={pending}>{body}</Card>`. For inline work use `<LoadingSpinner size="inline" label="Loading orders" />`.

### S4 · Empty lists

`<Text>No orders</Text>` → `<EmptyState title="No orders" icon={Inbox} size="inline" />` inside a card.

### S5 · Toasts

`useEffect(() => toast("success", "Saved"), [saved])` → `onClick={() => toast({ tone: "success", message: "Saved" })}` after a successful action. Obtain `toast` from `useToast()` at component scope. Put persistent problems in `Page alert`.

### S6 · Compact metrics

`{ sub: "Today", bar: 65 }` → `{ size: "sm", description: "Today", bar: 65, barLabel: "Orders shipped" }` in a metric spec.

### S7 · Metric tones

`{ label: "Orders", value: 12, iconColor: "text-blue" }` → `{ label: "Orders", value: 12, icon: Package, iconTone: "info", tone: "default" }`. Omit `valueTone` for the primary foreground.

## Status and colour

### K1 · Typed states · ui/hand-built-badge

`<Badge color={colours[state]}>{state}</Badge>` → `<Status of={states} value={state} />`. Define the vocabulary once with `const states = defineStatuses({ paid: { label: "Paid", tone: "success" }, due: { label: "Due", tone: "warning" } })`.

### K2 · Tone names

`<StatusDot status="active" label="Online" />` → `<StatusDot tone="success" label="Online" />`. Map inactive to neutral, pending to warning and error to danger. Alert and toast `type` and ProgressBar `color` also become `tone`.

Rename calendar event `color` to `tone`, for example `{ color: "blue" }` → `{ tone: "blue" }`.

### K3 · Badges

`<Badge>New · 5</Badge>` → `<Badge tone="info" count={5}>New</Badge>`. Move interaction to a button or choice control.

### K4 · Semantic colour · ui/no-raw-colour

`<Icon icon={CircleAlert} className="text-red" />` → `<Icon icon={CircleAlert} tone="danger" />`.

### K5 · Private styles

`.ui-card { color: var(--ui-text) }` → `<Card title="Orders"><Text>{name}</Text></Card>`. Delete overrides and extend `@leonardaustin/ui/stylelint` in your CSS lint config.

## Content

### Y1 · Text weight

`<Text weight="semibold">Items</Text>` → `<PageSection title="Items">{items}</PageSection>`. Review potential headings after the codemod removes weight. For ordinary emphasis use `<Text as="strong">`.

### Y2 · Contextual text

`<Text size="sm" tone="primary">{name}</Text>` → `<Text>{name}</Text>` in a cell or metadata slot.

### Y3 · Facts

`<Text>Owner: {name}</Text>` → `<MetadataGrid variant="inline" items={[{ label: "Owner", value: name }]} />`.

### Y4 · Counts · ui/no-count-in-title

`title="Orders (6)"` → `title="Orders" count={6}` on Card.

### Y5 · Dates

`{created.toLocaleString()}` → `<DateTime value={created} showTime />`. Use `EMPTY_VALUE` elsewhere for missing values.

### Y6 · Numbers · ui/no-locale-string-in-jsx

`{amount.toFixed(2)}` → `<Num kind="currency" currency="USD" value={amount} />`. In a table use the matching column kind.

### Y7 · Lists

`<ListItemLink href="/orders" trailing={edit} ... />` → `<List><ListItem title="Orders" href="/orders" actions={edit} /></List>`. Pass Button elements as actions here. Use `<ProseList items={notes} />` for plain strings.

### Y8 · Sentence case · ui/sentence-case

`title="Order History"` → `title="Order history"`. Keep proper nouns capitalised.

### Y9 · Helper notes

`<Text tone="muted">Optional</Text>` → `<PageSection title="Notes" description="Optional">`.

## Icons

### I1 · Icon references

`icon={<Inbox className="h-3.5 w-3.5" />}` → `icon={Inbox}`. Import Lucide components directly.
The `icon` prop takes a `LucideIcon`, so custom icons must accept an SVG ref via `forwardRef`.

### I2 · Required icons

`<EmptyState title="No orders" />` → `<EmptyState icon={Inbox} title="No orders" />`. Check tabs and navigation too. AuthCard needs an icon or logo.

### I3 · State icons

`<Check className="text-green" />` → `<Icon icon={Check} tone="success" />`. Include a text equivalent for meaningful states.

## Charts

### G1 · Chart names

`<BarChart data={sales} ... />` → `<BarChart aria-label="Units by region" data={sales} tone="info" />`. Give SparkLine a name or mark a decorative one `aria-hidden`.

### G2 · Series colours · ui/no-free-chart-colors

`{ color: "var(--blue)" }` → `{ tone: "series-1" }`. Use a meaningful tone for single measures. Multiple series can inherit palette order.

### G3 · Chart state · ui/no-chart-data-guard

`busy ? spinner : chart` → `<BarChart loading={busy} emptyMessage="No sales" ... />`. Pass the data array even when empty.

### G4 · Axes

`<ScatterChart data={points} ... />` → `<ScatterChart xLabel="Units" yLabel="Cost" data={points} ... />`. Label dual axes too.

### G5 · Rankings and ranges

`regions.map(renderBar)` → `<BarList aria-label="Units by region" tone="info" data={regions} />`. Replace range buttons with `<TimeRangePicker label="Period" options={ranges} value={range} onValueChange={setRange} />`.

## Accessibility

### A1 · Named content

`TranscriptLine` now requires a `role` and an accessible name through `aria-label` or `aria-labelledby`. The only role rename is `patient` to `customer`. The codemod replaces that literal and adds `role="customer"` where the old default was `patient`. Keep `staff` for human team members, `agent` for automated assistants and `system` for events.

`<TranscriptLine speaker="Alex" role="customer" aria-label="Alex">Hello</TranscriptLine>`

Also supply CodeBlock `label`, QrCode `aria-label`, AudioPlayer `title`, icon-only CopyButton `label` and Breadcrumbs `homeLabel`. Change `<AttachmentItem size={1024} ... />` to `<AttachmentItem bytes={1024} ... />` inside AttachmentList.

### A2 · Visible state

`<StatusDot tone="warning" />` → `<StatusDot tone="warning" label="Waiting" />`. Use `aria-label` for a standalone dot without visible text.

### A3 · Interactive elements

`<a href="/orders">Orders</a>` → `<Button variant="link" href="/orders">Orders</Button>`. Use field controls, Disclosure, CodeBlock and MetadataGrid for equivalent raw markup.

#### ui/no-raw-html

`<pre>{log}</pre>` → `<CodeBlock code={log} label="Import log" />`.

## Library contracts

### X1 · Styling props · ui/no-style-on-library

`<Card title="Orders" style={{ padding: 8 }} />` → `<Card title="Orders">{body}</Card>`. Remove `*ClassName`, `wrapperProps`, `beforeTable`, `tableProps` and `getRowProps`. Forward only supported attributes and handlers.

#### ui/no-classname-on-library

`<Text className="font-mono">` → `<Text mono>`.

### X2 · Styling helpers · ui/no-styling-kit

`<span className={badgeColors.green.soft}>Paid</span>` → `<Badge tone="success">Paid</Badge>`. Keep the package stylesheet import. Its internal utilities are private.

### X3 · Local copies

`import { Card } from "./Card"` → `import { Card } from "@leonardaustin/ui"`. Migrate local wrappers explicitly.

### X4 · Layout elements

`<Stack as="ul">` → `<List>`. Keep layout `as` to `div` or `section`. Use Form and MetadataGrid for those structures.
