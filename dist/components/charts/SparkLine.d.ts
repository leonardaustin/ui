import type { DomProps } from "../../lib/domProps";
import { type ChartTone } from "../../lib/seriesColors";
import { type ChartStateProps } from "./ChartState";
interface SparkLineBase extends ChartStateProps, DomProps<"svg"> {
    /** Values to plot left to right. Fewer than two points show the empty state. */
    data: number[];
    /** Width in px. Defaults to 60. */
    width?: number;
    /** Height in px. Defaults to 20. */
    height?: number;
    /** Lower bound of the Y scale. Defaults to the smallest value in `data`. */
    minValue?: number;
    /** Upper bound of the Y scale. Defaults to the largest value in `data`. */
    maxValue?: number;
    /** Line thickness in px. Defaults to 1.5. */
    strokeWidth?: number;
    /** Inset in px between the line and the edge of the SVG. Defaults to 1. */
    padding?: number;
    tone: ChartTone;
    /** Hide a decorative trend from assistive technology. */
    "aria-hidden"?: React.AriaAttributes["aria-hidden"];
    /**
     * Render a translucent area fill beneath the line. Off by default, preserving
     * the plain-line appearance.
     */
    area?: boolean;
    /** Opacity of the area fill when `area` is on. Defaults to 0.15. */
    areaOpacity?: number;
    /** Accessible name describing the data. */
    "aria-label"?: string;
    /** Extra classes for the `<svg>`. */
    className?: string;
}
export type SparkLineProps = SparkLineBase & ({
    "aria-label": string;
} | {
    "aria-hidden": true | "true";
});
export declare function SparkLine({ loading, emptyMessage, tone, data, width, height, minValue, maxValue, strokeWidth, padding, area, areaOpacity, "aria-label": ariaLabel, className, ref, ...rest }: SparkLineProps): import("react/jsx-runtime").JSX.Element;
export {};
