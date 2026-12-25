import type { HTMLAttributeAnchorTarget, ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
export type AppShellIcon = LucideIcon;
export interface AppShellBrand {
    name: string;
    /**
     * Links the brand, including a custom logo. When set, the logo must not contain its own link.
     * By default only the top bar's icon and name link to "/".
     */
    href?: string;
    icon?: React.ComponentType<{
        className?: string;
    }>;
    logo?: ReactNode;
}
export interface AppShellNavItem {
    label: string;
    path: string;
    icon: AppShellIcon;
    badge?: ReactNode;
    shortLabel?: string;
    keywords?: string[];
    end?: boolean;
}
export interface AppShellTopBarNavItem {
    label: string;
    path: string;
    href?: string;
    icon: AppShellIcon;
    badge?: ReactNode;
    end?: boolean;
    active?: boolean;
    target?: HTMLAttributeAnchorTarget;
    rel?: string;
    reloadDocument?: boolean;
}
export interface AppShellNavSection {
    title: string;
    /** Start closed. Open it when an item matches currentPath. */
    defaultCollapsed?: boolean;
    /** Links in the section. Pass an empty array for a section with only `content`. */
    items: AppShellNavItem[];
    /**
     * Your own content after `items`, such as a `DataState` with a `List` and a
     * `Button`. List rows look like navigation links here. It collapses with the
     * section, hides while the sidebar is a rail and isn't searched by the
     * command palette. In the mobile drawer, following one of its links closes
     * the drawer. An open drawer mounts a second copy, so avoid fixed IDs.
     */
    content?: ReactNode;
}
export interface AppShellAccount {
    name: string;
    email?: string;
    role?: string;
    avatarSrc?: string;
}
export interface AppShellBreadcrumbOptions {
    /** Label for the first crumb, which links to "/". */
    homeLabel: string;
    /** Display label per path segment (for example `{ users: "People" }`). Segments without one are capitalized. */
    labels?: Record<string, string>;
    /** Label override for the segment that follows a given parent segment, used when `labels` has no entry for it. */
    parents?: Record<string, string>;
}
