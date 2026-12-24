import { type ReactNode } from "react";
import type { DomProps } from "../../lib/domProps";
import { type AppShellNavigate } from "./navigation";
import type { AppShellAccount, AppShellBrand, AppShellNavItem, AppShellNavSection } from "./types";
export interface SidebarProps extends DomProps<"aside"> {
    navSections: AppShellNavSection[];
    brand: AppShellBrand;
    accounts?: AppShellAccount[];
    /** Links in the account menu, above Sign out. Needs at least one account. */
    accountLinks?: AppShellNavItem[];
    /** Show a Light, Dark and System switch in the account menu, above Sign out. Needs at least one account. Defaults to `false`. */
    showAccountColorMode?: boolean;
    initialAccountIndex?: number;
    onAccountChange?: (account: AppShellAccount, index: number) => void;
    onSignOut?: () => void;
    signOutPath?: string;
    signOutLabel?: string;
    /** Hide the settings and appearance controls at the bottom of the sidebar. */
    hideSettingsFooter?: boolean;
    /** Show the grip on the sidebar edge. Hiding it keeps pointer and keyboard resizing available. */
    showResizeHandle?: boolean;
    settingsPath?: string;
    settingsLabel?: string;
    onOpenSettings?: () => void;
    currentPath?: string;
    onNavigate?: AppShellNavigate;
    headerActions?: ReactNode;
    className?: string;
}
export declare function Sidebar({ navSections, brand, accounts, accountLinks, showAccountColorMode, initialAccountIndex, onAccountChange, onSignOut, signOutPath, signOutLabel, hideSettingsFooter, showResizeHandle, settingsPath, settingsLabel, onOpenSettings, currentPath, onNavigate, headerActions, className, ref, id, ...rest }: SidebarProps): import("react/jsx-runtime").JSX.Element;
