/**
 * SplitPaneLayout — a full-viewport-height container with main + panel areas.
 *
 * Used by Tables, Inbox, Components, and EmailDetail to create a layout
 * that breaks out of the page padding and fills the remaining viewport
 * height below the top bar. The main content area scrolls independently.
 *
 * The component uses a CSS calc based on `--topbar-height` to fill the
 * viewport minus the top navigation bar, and minus the title bar when a
 * `TitleBarSpace` is mounted.
 *
 * @example With a side panel
 * ```tsx
 * <SplitPaneLayout direction="row">
 *   <SplitPaneLayout.Main>
 *     <ResourceTable ... />
 *   </SplitPaneLayout.Main>
 *   <DetailPanel title="Details" icon={Info} open={panelOpen} onOpenChange={setPanelOpen}>
 *     ...
 *   </DetailPanel>
 * </SplitPaneLayout>
 * ```
 *
 * @example Column direction (e.g. Inbox bottom split)
 * ```tsx
 * <SplitPaneLayout direction="column">
 *   <SplitPaneLayout.Main>...</SplitPaneLayout.Main>
 *   <ReadingPanel orientation="bottom" />
 * </SplitPaneLayout>
 * ```
 *
 * @example EmailDetail — single column, no split
 * ```tsx
 * <SplitPaneLayout direction="column">
 *   <div>toolbar</div>
 *   <div className="flex-1 overflow-y-auto">content</div>
 * </SplitPaneLayout>
 * ```
 */
import { type ReactNode } from "react";
import type { DomProps } from "../../lib/domProps";
import { type EmptyStateSpec } from "./EmptyState";
import type { SearchSpec } from "./SearchInput";
export interface SplitPaneLayoutProps extends DomProps<"div"> {
    children: ReactNode;
    /**
     * Flex direction of the split.
     * - "row": side-by-side layout (main | panel)
     * - "column": stacked layout (main / panel)
     */
    direction: "row" | "column";
    /** Leading navigation for a row split. Becomes a horizontal switcher in narrow panes. */
    sidebar?: SplitPaneSidebarSpec;
    /** Additional utility classes for the root container. */
    className?: string;
}
declare function SplitPaneLayoutRoot({ children, direction, sidebar, className, ref, ...rest }: SplitPaneLayoutProps): import("react/jsx-runtime").JSX.Element;
export interface SplitPaneSidebarSpec {
    label: string;
    /** Persist the resized width between visits. */
    storageKey?: string;
    showResizeHandle?: boolean;
    search?: SearchSpec;
    empty?: EmptyStateSpec;
    items: readonly {
        title: string;
        href: string;
        current?: boolean;
        status?: ReactNode;
        description?: string;
        badges?: ReactNode;
        meta?: string;
    }[];
}
/** Props for SplitPaneLayout.Main. */
export interface SplitPaneLayoutMainProps extends DomProps<"div"> {
    children: ReactNode;
    /** Add shell padding and scroll the content. */
    padded?: boolean;
    className?: string;
}
/**
 * The scrollable main content area within a SplitPaneLayout.
 * Prevents flex children from expanding beyond available space
 * via min-w-0 and min-h-0.
 */
declare function Main({ children, padded, className, ref, ...rest }: SplitPaneLayoutMainProps): import("react/jsx-runtime").JSX.Element;
/**
 * Attach sub-components so consumers can write:
 *   <SplitPaneLayout>
 *     <SplitPaneLayout.Main>...</SplitPaneLayout.Main>
 *   </SplitPaneLayout>
 */
export declare const SplitPaneLayout: typeof SplitPaneLayoutRoot & {
    Main: typeof Main;
};
export {};
