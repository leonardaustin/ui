import type { HTMLAttributeAnchorTarget, ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
export type AppShellIcon = LucideIcon;
export interface AppShellBrand {
    name: string;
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
    items: AppShellNavItem[];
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
