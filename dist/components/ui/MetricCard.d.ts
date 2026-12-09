import type { ComponentPropsWithRef, ElementType, ReactNode } from "react";
import { type SemanticTone } from "../../lib/tones";
import type { ActionLinkProps } from "./ActionLink";
interface MetricCardContentProps {
    /** Small uppercase caption naming the metric. Accepts inline content. */
    label: ReactNode;
    /** The headline figure or inline content. */
    value: ReactNode;
    /** Secondary line of muted inline content below the value. */
    sub?: ReactNode;
    /** Semantic text tone for the headline value. Defaults to primary text. */
    valueTone?: SemanticTone;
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
    /** Progress bar fill as a percentage, clamped to 0-100. Omit to hide the bar. */
    bar?: number;
    /** Icon component drawn as a large faint watermark in the corner. */
    icon?: ElementType;
    /** Class name applied to the icon, typically a text colour utility. */
    iconColor?: string;
    /** Additional utility classes appended to the root element. */
    className?: string;
    /** Render a router anchor, forwarding the supplied attributes, children and ref. */
    renderLink?: ActionLinkProps["renderLink"];
}
export type MetricCardProps = MetricCardContentProps & ((Omit<ComponentPropsWithRef<"div">, "children"> & {
    href?: undefined;
}) | (Omit<ComponentPropsWithRef<"a">, "children"> & {
    /** Make the whole card a link. Use non-interactive content in this mode. */
    href: string;
}));
export declare function MetricCard({ label, value, valueTone, sub, trend, bar, icon: Icon, iconColor, className, ...root }: MetricCardProps): string | number | bigint | boolean | import("react/jsx-runtime").JSX.Element | Iterable<ReactNode> | Promise<string | number | bigint | boolean | import("react").ReactPortal | import("react").ReactElement<unknown, string | import("react").JSXElementConstructor<any>> | Iterable<ReactNode> | null | undefined> | null | undefined;
export {};
