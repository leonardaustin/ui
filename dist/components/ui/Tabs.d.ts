import { type ReactNode } from "react";
import { type LucideIcon } from "lucide-react";
import type { DomProps } from "../../lib/domProps";
export interface TabItem {
    key: string;
    label: string;
    /** Panel content. Omit on every tab for a tablist-only mode that renders no panel. */
    content?: ReactNode;
    /** Decorative icon shown before the label. */
    icon: LucideIcon;
    /** Number shown after the label, including zero. */
    count?: number;
    /** Spoken description of the count, such as "12 messages". */
    countLabel?: string;
}
export type TabsVariant = "underline" | "segmented";
export type TabsProps = Omit<DomProps<"div">, "defaultValue" | "children" | "onChange"> & {
    tabs: TabItem[];
    /** Use a rounded track and filled selection. Defaults to an underline. */
    variant?: TabsVariant;
    "aria-label": string;
    /** Key of the initially active tab when uncontrolled; falls back to the first tab. */
    defaultValue?: string;
    /** Controlled active tab key. When set, the parent owns the state. */
    value?: string;
    /** Called with the tab key whenever a tab is selected. */
    onValueChange?: (key: string) => void;
    /** Extra classes for the root element. */
    className?: string;
};
export declare function Tabs({ tabs, variant, defaultValue, value, onValueChange, className, "aria-label": label, ref, ...rest }: TabsProps): import("react/jsx-runtime").JSX.Element;
