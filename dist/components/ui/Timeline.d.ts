/**
 * Timeline — a vertical timeline with colored dot markers and connector lines.
 *
 * Used on the Profile page to show recent activity. Each item has a colored
 * dot, a vertical connector line (except the last item), and text content.
 *
 * @example
 * ```tsx
 * <Timeline
 *   items={[
 *     { id: 1, dot: "blue",   text: "Deployed v2.4.1",       time: "2h ago" },
 *     { id: 2, dot: "purple", text: "Merged PR #482",        time: "5h ago" },
 *     { id: 3, dot: "green",  text: "Resolved Issue #1024",  time: "Yesterday" },
 *   ]}
 * />
 * ```
 */
import type { DomProps } from "../../lib/domProps";
import { type Tone } from "../../lib/tones";
interface TimelineItem {
    /** Unique identifier for React keys. */
    id: string | number;
    /** Shared tone for the marker. */
    dot?: Tone;
    tone?: Tone;
    /** Primary text describing the activity. */
    text: string;
    /** Timestamp or relative time string. */
    time: string;
}
export interface TimelineProps extends DomProps<"div"> {
    /** List of timeline entries to render, in chronological order. */
    items: TimelineItem[];
    /** Additional utility classes for the root container. */
    className?: string;
}
export declare function Timeline({ items, className, ref, ...rest }: TimelineProps): import("react/jsx-runtime").JSX.Element;
export {};
