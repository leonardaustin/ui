# Migrating to @leonardaustin/ui 2.0

Start from a clean working tree. The codemod edits source files in place.

1. Upgrade to `@leonardaustin/ui@^2.0.0` and install TypeScript if needed.
2. Run the codemod from the package that owns your source directory.

   ```sh
   node node_modules/@leonardaustin/ui/dist/codemods/v2.js src/
   ```

   The codemod needs TypeScript 5.9 or 6.0. If your app uses TypeScript 7, run it from a temporary folder instead:

   ```sh
   npm install --prefix /tmp/ui-codemod typescript@6.0 @leonardaustin/ui@2
   node /tmp/ui-codemod/node_modules/@leonardaustin/ui/dist/codemods/v2.js src/
   ```

3. Review the diff and resolve `TODO(ui v2)` comments. Check wrappers, re-exports and spread props by hand.
4. Manually add a Lucide component such as `icon={Mail}` to each `Card`, `AuthCard` (even with a logo), `Tile`, `DetailPanel` (including `TablePage.detail`) and titled `Dialog` or `SideSheet`. Omit it on overlays named only by `aria-label`.
5. Run your type checker and ESLint with `ui.configs.recommended`. Fix the warnings below.

## Themes

Glass, Studio and Public Service component styles and the Shiki foreground in Cyber Brutal Light use CSS container style queries. They require Chrome or Edge 111+, Safari 18+ or Firefox 151+. Older browsers keep the palettes and layout but lose those component styles and use the default Shiki foreground. If you maintain a custom theme, copy the complete component groups from the [Themes page](https://ui.leonardaustin.com/themes).

Apps that never chose a theme now default to Studio Dark or Studio Light for the active mode, replacing the unclassed Dark palette and Light respectively. This also changes the default fonts, root font size, radius, tracking and accent to Studio’s.

Dark, Light, Light Inverted, Solarized and HashiTheme were removed. Replace explicit theme IDs with a supported theme. A saved preference naming a removed theme is discarded, so the app’s default for that mode applies. It uses Studio unless `initialSettings` sets another theme for that mode.

Settings saved by earlier versions may already store the previous default accent preset (`purple`). That preset stays selected until the user picks “Theme default”.

## Page titles · P3

```tsx
<Page title="Orders" width="full">
  <PageSection title="Recent orders">{orders}</PageSection>
</Page>
```

Keep the required `title` on `Page` and `TablePage`. It names the final breadcrumb and document title, and supplies the screen-reader-only `h1` by default. Keep `titleRef` if the router uses it for focus.

## Visible article titles · P3

```tsx
return (
  // eslint-disable-next-line ui/no-visible-page-title -- The article title is part of the content.
  <Page title={article.title} width="default" showTitle>
    <ProseContent>{article.body}</ProseContent>
  </Page>
);
```

Use `showTitle` where the title is part of the content. Include a reason in the inline ESLint disable. Enable breadcrumbs for ordinary routed pages. A page without an enabled breadcrumb host or `showTitle` emits a development warning.

## Removed descriptions · P5

```tsx
<PageSection
  title="Shipping details"
  description="Use the recipient’s delivery address."
>
  {addressFields}
</PageSection>
```

The codemod removes `description` from `Page` and `TablePage` and records the original value in a TODO. Move copy that still belongs in the UI into a `PageSection` description or the relevant empty state.

## Parent breadcrumbs · P11

```tsx
<Page
  title="Edit order"
  width="narrow"
  crumbs={[{ label: "Orders", href: "/orders" }]}
>
  {form}
</Page>
```

Use the parent crumb to go up and the browser’s Back control to go back in history. `crumbs` replaces the path-derived parents between home and the current page. Omit it when the path already describes the hierarchy.

The codemod converts direct `back` props to `crumbs` and strips a leading arrow or “Back to” from inline string labels. It removes `BackLink` JSX and named imports and leaves a TODO with the destination. Add that destination to the page’s crumbs where it represents a parent.

## Page bar and table layout · P5, P10

```tsx
<TablePage
  title="Orders"
  primaryAction={{ label: "Create order", href: "/orders/new" }}
  toolbar={toolbar}
  table={table}
/>
```

`Page` renders a compact in-content bar when it has tabs, metadata or actions. `status` appears next to the final breadcrumb. With `tabs`, `TablePage` places its primary action alongside the tabs above the toolbar. Without tabs, the primary action joins the toolbar’s right-hand action group.

## AppShell document title and product links · N6, N7

```tsx
<AppShell
  brand={brand}
  navSections={navSections}
  currentPath={pathname}
  currentSearch={search}
  onNavigate={navigate}
  breadcrumbs={{ homeLabel: "Home", labels: { orders: "Orders" } }}
  topBarNavItems={productLinks}
  documentTitle={(page) => `${page} | ${brand.name}`}
>
  {route}
</AppShell>
```

The default browser tab title is `Page · Brand` inside `AppShell` and the plain page title outside it. Use `documentTitle` to change the format. Remove any competing document title assignment for the route.

Breadcrumbs appear on the left even when `topBarNavItems` is set. Product links appear on the right at `lg` and up and in the mobile drawer below `lg`. Use `breadcrumbs.labels` for path-derived parent labels.

## Choosing the selected value again · F8, F9

A single `Select`, `RadioPill`, `TimeRangePicker`, `Toolbar.view`, `Card.view` and the current page in a pager no longer call their change handler when the user picks the value that is already selected. In 2.0.0 they did. Offer a separate button if picking it again should refresh the data.

## Recommended ESLint warnings

- `ui/no-visible-page-title` flags `showTitle` on `Page` and `TablePage` and a leading `PageSection` whose static title repeats the page title. Remove the duplicate or give the section a title that describes its content.
- `ui/no-back-link` flags back-labelled or left-arrow `Button`, `ActionLink` and action-spec links. It also flags click handlers that navigate back, such as `history.back()` or `navigate(-1)`. Use parent crumbs and browser Back.

## URL state recap · P12

Keep search, filters, sort and pagination in `useUrlTableState`. Fetch from its `query` and apply sorting and filtering on the server before pagination. Keep routed tabs and selected records in `useUrlState` and pass `currentSearch` with `onNavigate` to `AppShell`. Push discrete changes and replace while typing. [URL state examples](https://ui.leonardaustin.com/components/url-state)
