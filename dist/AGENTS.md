# Building with @leonardaustin/ui

Use the [component examples](https://ui.leonardaustin.com/) and [rulebook](./RULEBOOK.md). For an upgrade, read the [migration guide](https://github.com/leonardaustin/ui/blob/main/dist/MIGRATING-1.0.md).

## Page recipes

- Start a route with `Page` and a title. Set `width` to `narrow` for short forms, `default` for ordinary content or `full` for wide layouts. Group content with titled `PageSection`s. Keep the header mounted while `DataState` handles loading and errors.
- For a collection, pass `title`, `toolbar` and `table` to `TablePage`. Supply `data` or `groups`, `state`, `empty` and columns with a `kind`. Give one column `kind: "primary"` and use `getRowHref` for navigation.
- Keep filters, search, sort, page, tabs and the selected record in the URL with `useUrlTableState`/`useUrlState`; with AppShell pass `currentSearch` alongside `onNavigate`.
- Use `Form` with `onSubmit`, `actions` and titled `FormSection`s with one or two columns. Give each control a label. When an overlay owns the actions, target the form by ID.

## Composition rules

| ID      | Rule                                                                                       |
| ------- | ------------------------------------------------------------------------------------------ |
| R1 / P1 | Use a full-bleed `TablePage` for a table-led route. Keep it outside cards.                 |
| R2 / F1 | Put labelled filters in `Toolbar.filters`. It renders `Select kind="filter"` on the right. |
| R3 / T1 | A table inside a `Card` inherits inset spacing and stripes without a second frame.         |
| R4 / N1 | Give every `Tabs` and `NavTabs` item a Lucide icon.                                        |
| R5 / C1 | Give every `Card` a string `title`. Use `Tile` for a clickable surface.                    |
| R6 / D8 | The built-in handle shows by default; hide it only with `showResizeHandle={false}`.        |

Use the library's components and typed slots. A `className` warning means the library is missing something. [File an issue](https://github.com/leonardaustin/ui/issues) with the layout you need. Avoid inline styles, internal selectors and copies of library components.

## Lint setup

For JSX and TSX, combine the UI rules with `typescript-eslint` in `eslint.config.mjs`.

```ts
import ui from "@leonardaustin/ui/eslint";
import tseslint from "typescript-eslint";

export default [
  ...tseslint.configs.recommended,
  { files: ["**/*.{jsx,tsx}"], languageOptions: { parser: tseslint.parser } },
  ui.configs.recommended,
];
```

The recommended rules report errors except `ui/no-classname-on-library`, which warns. Extend `@leonardaustin/ui/stylelint` in your Stylelint config to check CSS. Follow the rule IDs in development warnings to the matching rulebook entries.
