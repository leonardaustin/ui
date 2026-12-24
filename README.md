# @leonardaustin/ui

React components that won't build a bad page.

Every table column declares its kind, every tab has an icon, and a table page is built one way. TypeScript, development warnings and an ESLint plugin catch the rest before review does.

[Docs and examples](https://ui.leonardaustin.com/) · [Rulebook](https://github.com/leonardaustin/ui/blob/main/dist/RULEBOOK.md) · [Changelog](CHANGELOG.md)

## Install

```sh
pnpm add @leonardaustin/ui react react-dom lucide-react
```

Import the stylesheet once in your app entry file and wrap the app in the three providers.

```tsx
import type { ReactNode } from "react";

import {
  SettingsProvider,
  ThemeProvider,
  ToastProvider,
} from "@leonardaustin/ui";

import "@leonardaustin/ui/styles.css";

export function Root({ children }: { children: ReactNode }) {
  return (
    <SettingsProvider storageKey="my-app-settings">
      <ThemeProvider>
        <ToastProvider>{children}</ToastProvider>
      </ThemeProvider>
    </SettingsProvider>
  );
}
```

## Studio accents

Studio Light and Dark share one saved `StudioAccent`. Set `initialSettings={{ studioAccent: "teal" }}` on `SettingsProvider` to choose a starting colour. The Theme menu and Sidebar offer the eight `AccentColor` presets, mint, a colour picker and a reset to blue.

In Studio, `useSettings().studioAccent` exposes the saved `value`, the picker `color` and `setValue`. Pass a preset or a hex string (`#rgb` or `#rrggbb`). Passing `"blue"` restores the current mode’s default. A valid `customAccent={{ light, dark }}` brand colour takes precedence for that mode and hides the controls. Other editable themes keep their own `accentColor`. Public Service uses a fixed palette.

## Charts

[Explore the chart gallery](https://ui.leonardaustin.com/demo/charts) or [browse examples and props](https://ui.leonardaustin.com/components). Select a job in the dependency graph to highlight it on the timeline. Select either unit test attempt to find its job in the graph. Drag the ruler or use the arrow keys to pin a time and see which jobs ran together. Press Escape to clear the pin.

| Component          | Use it to                                             |
| ------------------ | ----------------------------------------------------- |
| `AreaChart`        | Show how a value changes over time.                   |
| `BarChart`         | Compare values across categories.                     |
| `BarLineChart`     | Compare two measures on separate scales.              |
| `BarList`          | Rank items by value.                                  |
| `CalendarHeatmap`  | Compare daily activity across weeks and months.       |
| `ChartLegend`      | Highlight, hide or isolate series by key.             |
| `DependencyGraph`  | Trace prerequisites and parallel steps in a workflow. |
| `DonutChart`       | Show parts of a whole in a ring.                      |
| `FunnelChart`      | Track conversion through ordered stages.              |
| `Heatmap`          | Compare values across a labelled matrix.              |
| `Histogram`        | Group observations into frequency bins.               |
| `LineChart`        | Inspect several time series at a shared point.        |
| `RadarChart`       | Compare values across several axes.                   |
| `RadialBarChart`   | Show values as concentric arcs.                       |
| `SankeyChart`      | Follow flows between sources and destinations.        |
| `ScatterChart`     | Compare observations by position and optional size.   |
| `SparkLine`        | Show a compact trend without axes.                    |
| `StackedAreaChart` | Track how contributions to a total change over time.  |
| `StackedBarChart`  | Compare totals and their breakdown across categories. |
| `Treemap`          | Compare proportions using nested rectangles.          |
| `VerticalBarChart` | Compare values using vertical bars.                   |
| `WaterfallChart`   | Inspect overlapping jobs, attempts and child lanes.   |

### Guides, bars and series colours

`AreaChart`, `BarChart`, `VerticalBarChart`, `StackedBarChart`, `Histogram`, `ScatterChart`, `LineChart` and `StackedAreaChart` accept `gridLines`. Choose `"horizontal"`, `"vertical"`, `"both"` or `"none"` from `ChartGridLines`. Omit the prop to keep the chart’s usual guides. Choosing `"none"` leaves the axes in place.

`BarChart` and `StackedBarChart` default to `fillStyle="solid"`. Set `fillStyle="gradient"` to fade bars towards the baseline. Hover or focus shows the full colour.

Set `tone: "accent"` on a series to follow the theme accent. Pass the same array to the chart and to `ChartLegend` through its `segments` prop so the keys match the plot.

## Surfaces and metrics

Set `pattern="dots"` on a titled `Card` to decorate its body or on `DependencyGraph` to decorate the canvas. Both default to `"none"`. A `translucent` Card keeps its border and contents opaque.

`MetricGrid` defaults to `variant="cards"`. Use `variant="strip"` with the same `items` to show an inline icon, label and tabular value for each metric on a shared surface.

## ESLint

Install `eslint`, `typescript` and `typescript-eslint` as dev dependencies. For JSX and TSX, add the recommended rules to `eslint.config.mjs`.

```ts
import ui from "@leonardaustin/ui/eslint";
import tseslint from "typescript-eslint";

export default [
  ...tseslint.configs.recommended,
  { files: ["**/*.{jsx,tsx}"], languageOptions: { parser: tseslint.parser } },
  ui.configs.recommended,
];
```

## Upgrading from 0.x

Install version 1 and TypeScript. Start with a clean working tree and run the codemod from your app directory. It edits files in place.

```sh
node node_modules/@leonardaustin/ui/dist/codemods/v1.js src/
```

The codemod needs TypeScript 5.9 or 6.0. If your app uses TypeScript 7, run it from a temporary folder instead:

```sh
npm install --prefix /tmp/ui-codemod typescript@6.0 @leonardaustin/ui@1
node /tmp/ui-codemod/node_modules/@leonardaustin/ui/dist/codemods/v1.js src/
```

Review the diff, run TypeScript and ESLint, and use the [1.0 migration guide](https://github.com/leonardaustin/ui/blob/main/dist/MIGRATING-1.0.md) to resolve any `TODO(ui-1.0)` markers.

## Upgrading from 1.x

In 2.0, `Page` and `TablePage` use `title` for the current breadcrumb, the document title and a screen-reader heading. Tabs, metadata and actions use a compact page bar.

```tsx
<Page
  title="Edit order"
  width="narrow"
  crumbs={[{ label: "Orders", href: "/orders" }]}
>
  <PageSection title="Order details">{form}</PageSection>
</Page>
```

Run the v2 codemod and resolve its TODOs and the new lint warnings. [2.0 migration guide](https://github.com/leonardaustin/ui/blob/main/dist/MIGRATING-2.0.md)

## Custom themes

Glass, Studio and Public Service component styles and the Shiki foreground in Cyber Brutal Light use CSS container style queries. They require Chrome or Edge 111+, Safari 18+ or Firefox 151+. Older browsers keep the palettes and layout but lose those component styles and use the default Shiki foreground.

Choose a built-in theme on the [Themes page](https://ui.leonardaustin.com/themes) and copy its CSS. Save it as a `*.theme.css` file and import it after the library stylesheet.

```tsx
import "@leonardaustin/ui/styles.css";
import "./studio-dark.theme.css";
```

Put scoped theme classes on a wrapper element, not on a library component's own root. Gated component rules apply wherever the theme's tokens are inherited, so parts of a selector can match elements outside the wrapper, such as an `article` around it.

Keep the selector from the copied block. For example, activate Studio Dark with `forcedTheme="studioDark"` on `SettingsProvider`, or include it in `themePair`. Edit the values to customize that theme. Keep Glass fallback blocks with the main block. Each component rule needs all the variables in its group. See [Theme tokens](https://ui.leonardaustin.com/components/theme-tokens) for the groups.

`SettingsProvider` sets fonts, root font size, radii, border width, tracking, line height and density inline. Change these through the theme customizer. The corresponding CSS values apply without the provider. A chosen accent preset overrides the CSS accent except in Studio and Public Service. For brand colours, pass `customAccent` with light and dark hex values. Public Service always keeps its own accent.
