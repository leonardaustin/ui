import { type ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import type { DomProps } from "../../lib/domProps";
import { type Tone } from "../../lib/tones";
import type { ActionLinkProps } from "./ActionLink";
interface MetricCardContentProps {
    /** Small uppercase caption naming the metric. Accepts inline content. */
    label: ReactNode;
    /** The headline figure or inline content. */
    value: ReactNode;
    /**
     * Optional trend indicator rendered below the value. `value` is the change
     * string (e.g. "+12.5%"), `label` is the supporting context (e.g. "vs last
     * week"), and `tone` controls the color of the change: positive (green),
     * negative (red), or neutral (muted).
     */
    trend?: {
        label: string;
        tone: "negative" | "neutral" | "positive";
        value: string;
    };
    /** Additional utility classes appended to the root element. */
    className?: string;
    /** Render a router anchor, forwarding the supplied attributes, children and ref. */
    renderLink?: ActionLinkProps["renderLink"];
}
type MetricStyle = {
    tone: Tone | "default";
    /** Defaults to the primary foreground. */
    valueTone?: Tone;
    description?: string;
    size?: "sm" | "md";
} & ({
    icon: LucideIcon;
    iconTone: Tone;
} | {
    icon?: undefined;
    iconTone?: undefined;
}) & ({
    bar: number;
    barLabel: string;
} | {
    bar?: never;
    barLabel?: never;
});
export type MetricCardProps = MetricCardContentProps & MetricStyle & ((DomProps<"div"> & {
    href?: undefined;
}) | (DomProps<"a"> & {
    /** Make the whole card a link. Use non-interactive content in this mode. */
    href: string;
}));
export interface MetricGridProps extends DomProps<"div"> {
    variant?: "cards" | "strip";
    /** Columns below 40rem. Use three for short labels and figures. Defaults to two. */
    mobileColumns?: 1 | 2 | 3;
    items: MetricCardProps[];
}
export declare function MetricGrid({ variant, mobileColumns, items, className, ...rest }: MetricGridProps): import("react/jsx-runtime").JSX.Element | null;
export declare function MetricCard({ tone, iconTone, description, size, barLabel, label, value, valueTone, trend, bar, icon: Icon, className, ...root }: MetricCardProps): import("react/jsx-runtime").JSX.Element;
export {};
