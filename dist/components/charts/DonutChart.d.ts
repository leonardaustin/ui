import type { DomProps } from "../../lib/domProps";
import { type ChartTone } from "../../lib/seriesColors";
import { type ChartStateProps } from "./ChartState";
export interface DonutSegment {
    name: string;
    value: number;
    tone?: ChartTone;
}
export interface DonutChartProps extends ChartStateProps, DomProps<"div"> {
    /** Slices to draw; each has a `name`, `value`, and optional `tone`. Non-positive values draw nothing. */
    segments: DonutSegment[];
    /** Diameter of the donut in px. Defaults to 180. */
    size?: number;
    /** Ring thickness in px. Defaults to 28. */
    strokeWidth?: number;
    /** Format segment values in the tooltip, center total, and legend. Defaults to locale-grouped numbers. */
    valueFormatter?: (value: number) => string;
    /** Format each segment's share of the total. Defaults to one decimal place with a `%` sign. */
    percentageFormatter?: (value: number) => string;
    /** Show values below the chart. Select a legend key to pin a slice without changing the total. Defaults to `true`. */
    showLegend?: boolean;
    /** Accessible name describing the data. */
    "aria-label": string;
    /** Extra classes for the wrapper element. */
    className?: string;
}
export declare function DonutChart({ loading, emptyMessage, segments: input, size, strokeWidth, valueFormatter, percentageFormatter, showLegend, "aria-label": ariaLabel, className, ref, ...rest }: DonutChartProps): import("react/jsx-runtime").JSX.Element;
