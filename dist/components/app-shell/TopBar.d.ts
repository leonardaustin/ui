import { type ReactNode } from "react";
import type { DomProps } from "../../lib/domProps";
import { type CommandPaletteShortcut } from "./commandPaletteEvents";
import { type AppShellNavigate } from "./navigation";
import type { AppShellBrand, AppShellBreadcrumbOptions, AppShellTopBarNavItem } from "./types";
export interface TopBarProps extends DomProps<"header"> {
    /** Called when the menu button is clicked. Shown below `lg` with nav links or no sidebar, below `md` otherwise. */
    onMobileMenuToggle?: () => void;
    /**
     * Product name linking to "/", or a custom `logo`, before the links. Set `brand.href` to link either to another page.
     * Shown only when `showSidebar` and `breadcrumbs` are both `false`.
     */
    brand?: AppShellBrand;
    /** With no sidebar, hide its toggle and put navigation on the left. */
    showSidebar?: boolean;
    /** Breadcrumb label options. Pass `false` to hide breadcrumbs. */
    breadcrumbs?: AppShellBreadcrumbOptions | false;
    /** Links appear before actions and move into a menu as space runs out. Hidden below `lg`. */
    navItems?: AppShellTopBarNavItem[];
    /** Accessible label for the nav links. Defaults to "Primary". */
    navLabel?: string;
    /** Show the search button that opens the command palette. Defaults to `true`. */
    showCommandTrigger?: boolean;
    /** Label on the search button. Defaults to "Search". */
    commandTriggerLabel?: string;
    /** Shortcut whose label is shown on the search button. Defaults to ⌘K. */
    commandShortcut?: CommandPaletteShortcut;
    /** Current location pathname, used for breadcrumbs and to mark the active nav item. */
    currentPath?: string;
    /** Called with the target path on a plain left-click of a crumb or nav link, for client-side routing. */
    onNavigate?: AppShellNavigate;
    /** Show the color mode button and theme menu. Defaults to `true`. */
    showThemeControls?: boolean;
    /** Called when the search button is clicked. Defaults to opening the command palette. */
    onCommandTrigger?: () => void;
    /** Extra content rendered at the right of the bar, before the search button. */
    actions?: ReactNode;
}
export declare function TopBar({ onMobileMenuToggle, brand, showSidebar, breadcrumbs, navItems, navLabel, showCommandTrigger, commandTriggerLabel, commandShortcut, currentPath, onNavigate, showThemeControls, onCommandTrigger, actions, className, ref, ...rest }: TopBarProps): import("react/jsx-runtime").JSX.Element;
