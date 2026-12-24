import type { NavTabItem } from "../components/ui/NavTabs";
/** Build navigation links from the current search. The first tab is the default. */
export declare function useUrlTabs(pathname: string, items: readonly Omit<NavTabItem, "href" | "aria-current">[], resetKeys?: readonly string[]): {
    activeKey: string;
    tabs: NavTabItem[];
};
