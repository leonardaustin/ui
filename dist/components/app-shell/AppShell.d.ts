import { type ReactNode } from "react";
import type { DomProps } from "../../lib/domProps";
import type { CommandPaletteShortcut } from "./commandPaletteEvents";
import type { AppShellNavigate } from "./navigation";
import type { AppShellAccount, AppShellBrand, AppShellBreadcrumbOptions, AppShellNavItem, AppShellNavSection, AppShellTopBarNavItem } from "./types";
export interface AppShellProps extends DomProps<"div"> {
    /** Routed page content, rendered inside the `#main-content` <main>. */
    children?: ReactNode;
    /** Titled groups of nav items for the sidebar; also the mobile drawer items and the default command palette items. */
    navSections: AppShellNavSection[];
    /** Brand name with an optional icon or full logo. Set `brand.href` to link it in the sidebar, mobile drawer and top bar (see `showSidebar`). */
    brand: AppShellBrand;
    /** Accounts offered in the sidebar account switcher. The switcher is hidden when omitted or empty. */
    accounts?: AppShellAccount[];
    /** Links such as "Account settings" in the account menu, above Sign out. The menu needs at least one of `accounts`. On phones they are in the mobile drawer under "Account", before the first section with `content`, or last if there is none. The default command palette items include them. */
    accountLinks?: AppShellNavItem[];
    /** Show a Light, Dark and System switch in the account menu, above Sign out. The menu needs at least one of `accounts`. On phones it follows `accountLinks` in the mobile drawer. Defaults to `false`. */
    showAccountColorMode?: boolean;
    /** Items for the mobile bottom tab bar. Defaults to none. */
    bottomNavItems?: AppShellNavItem[];
    /** Items searchable in the command palette. Defaults to the links in `navSections`, then `accountLinks`. */
    commandItems?: AppShellNavItem[];
    /** Breadcrumb label options for the top bar. Pass `false` to hide breadcrumbs. With no sidebar either, the top bar shows the `brand`. */
    breadcrumbs?: AppShellBreadcrumbOptions | false;
    /** Format the browser tab title. Defaults to "Page · Brand". */
    documentTitle?: (page: string) => string;
    /** Index of the account active on first render. Defaults to the first account. */
    initialAccountIndex?: number;
    /** Called with the account and its index when the user switches accounts. */
    onAccountChange?: (account: AppShellAccount, index: number) => void;
    /** Called when the sign out item is clicked. Takes precedence over `signOutPath`; the item is hidden if neither is set. */
    onSignOut?: () => void;
    /** Path navigated to on sign out when `onSignOut` is not provided. */
    signOutPath?: string;
    /** Label for the sign out item. Defaults to "Sign out". */
    signOutLabel?: string;
    /** Hide the sidebar settings and appearance controls. Defaults to `false`. */
    hideSettingsFooter?: boolean;
    /** Show the sidebar grip. Hiding it keeps pointer and keyboard resizing available. */
    showResizeHandle?: boolean;
    /**
     * When false, align product links to the left and hide the desktop sidebar.
     * Desktop users won't see navSections, accounts, accountLinks, showAccountColorMode, onSignOut or the settings footer.
     * With `breadcrumbs={false}` too, the top bar shows the `brand` before the links.
     */
    showSidebar?: boolean;
    /** Path navigated to by the settings menu link when `onOpenSettings` is not provided. */
    settingsPath?: string;
    /** Label for the settings menu link. Defaults to "All Settings". */
    settingsLabel?: string;
    /** Called when the settings menu link is clicked. Takes precedence over `settingsPath`; the link is hidden if neither is set. */
    onOpenSettings?: () => void;
    /** Mount the command palette and its keyboard shortcut. Defaults to `true`. */
    showCommandPalette?: boolean;
    /** Show the search button in the top bar that opens the command palette. Defaults to `true`; also requires `showCommandPalette`. */
    showCommandTrigger?: boolean;
    /** Label on the top bar command palette button. Defaults to "Search". */
    commandTriggerLabel?: string;
    /** Placeholder in the command palette's search box. Defaults to "Search pages...". */
    commandPlaceholder?: string;
    /** Keyboard shortcut that toggles the command palette, also shown on the trigger button. Defaults to ⌘K. */
    commandShortcut?: CommandPaletteShortcut;
    /** Extra content rendered in the sidebar header (and the mobile drawer header). */
    sidebarHeaderActions?: ReactNode;
    /** Extra content rendered at the right of the top bar, before the command trigger. */
    topBarActions?: ReactNode;
    /** Show the color mode button and theme menu in the top bar. Hide them on a page with its own `ThemePicker`. Defaults to `true`. */
    showThemeControls?: boolean;
    /** Links shown in the top bar and mobile drawer. They appear before the top bar actions at lg and up. */
    topBarNavItems?: AppShellTopBarNavItem[];
    /** Accessible label for the top bar navigation. Defaults to "Primary". */
    topBarNavLabel?: string;
    /** Current location pathname, used to highlight active nav items and build breadcrumbs. */
    currentPath: string;
    /** Pass location.search (including "") to route URL state through LinkProvider's navigate or onNavigate. */
    currentSearch?: string;
    /** Restore focus on Back and Forward. Defaults to true. */
    restoreFocus?: boolean;
    /** Overrides LinkProvider's navigate for shell navigation and URL state. */
    onNavigate?: AppShellNavigate;
    /** Extra classes for the outer shell element. */
    className?: string;
}
/**
 * Top-level app chrome: sidebar, top bar, mobile drawer, and bottom nav around
 * the routed `children`. A leading skip link jumps focus to the `#main-content`
 * <main>. When `showCommandPalette` is on it mounts a CommandPalette bound to
 * `commandShortcut` (default ⌘K) whose searchable items default to the
 * links in `navSections` and `accountLinks` (override via `commandItems`).
 */
export declare function AppShell({ children, navSections, brand, accounts, accountLinks, showAccountColorMode, bottomNavItems, commandItems, breadcrumbs, documentTitle, initialAccountIndex, onAccountChange, onSignOut, signOutPath, signOutLabel, hideSettingsFooter, showResizeHandle, showSidebar, settingsPath, settingsLabel, onOpenSettings, showThemeControls, showCommandPalette, showCommandTrigger, commandTriggerLabel, commandPlaceholder, commandShortcut, sidebarHeaderActions, topBarActions, topBarNavItems, topBarNavLabel, currentPath, currentSearch, restoreFocus, onNavigate, className, ref, ...rest }: AppShellProps): import("react/jsx-runtime").JSX.Element;
