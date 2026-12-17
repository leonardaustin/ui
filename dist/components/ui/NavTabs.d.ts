import { type AnchorHTMLAttributes, type ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import type { DomProps } from "../../lib/domProps";
import type { TabsVariant } from "./Tabs";
export interface NavTabItem {
    key: string;
    href: string;
    "aria-current"?: "page";
    label: string;
    icon: LucideIcon;
    count?: number;
}
export type NavTabsProps = DomProps<"nav"> & {
    items: NavTabItem[];
    /** Use a rounded track and filled current link. Defaults to an underline. */
    variant?: TabsVariant;
    "aria-label": string;
    /** Key of the current tab; it is styled as active and given `aria-current="page"`. */
    activeKey?: string;
    /** Router adapters must render a real anchor and forward all supplied accessibility and class attributes. */
    renderLink?: (props: AnchorHTMLAttributes<HTMLAnchorElement> & {
        href: string;
    }, item: NavTabItem) => ReactNode;
};
/** Link navigation: route matching and permissions remain application-owned. */
export declare function NavTabs({ items, variant, activeKey, renderLink, className, "aria-label": label, ...props }: NavTabsProps): import("react/jsx-runtime").JSX.Element;
