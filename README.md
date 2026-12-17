# @leonardaustin/ui

React components for application pages, forms, tables and charts.

## Install

```bash
pnpm add @leonardaustin/ui react react-dom lucide-react
```

Import the bundled stylesheet once in your app entry:

```tsx
import "@leonardaustin/ui/styles.css";
```

## Setup

Wrap your app with the settings and theme providers:

```tsx
import type { ReactNode } from "react";

import {
  SettingsProvider,
  ThemeProvider,
  ToastProvider,
} from "@leonardaustin/ui";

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

[Docs and examples](https://ui.leonardaustin.com/) · [Rulebook](https://github.com/leonardaustin/ui/blob/main/dist/RULEBOOK.md) · [Migration guide](https://github.com/leonardaustin/ui/blob/main/dist/MIGRATING-1.0.md)
