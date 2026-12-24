import type { DomProps } from "../../lib/domProps";
import { type ChartTone } from "../../lib/seriesColors";
import { type ChartStateProps } from "./ChartState";
export interface RadarDataPoint {
    label: string;
    value: number;
}
export interface RadarChartProps extends ChartStateProps, DomProps<"div"> {
    tone: ChartTone;
    /** Axes of the radar, each with a `label` and numeric `value`, drawn clockwise from the top. */
    data: RadarDataPoint[];
    /** Max value for the scale. Defaults to auto from data. */
    maxValue?: number;
    /** Width and height of the chart in px (minimum 80). Defaults to 240. */
    size?: number;
    /** Number of concentric guide rings. Defaults to 4. */
    rings?: number;
    /** Space in px reserved around the plot for axis labels. Defaults to 18. */
    labelOffset?: number;
    /** Format axis labels before optional truncation. */
    labelFormatter?: (label: string, datum: RadarDataPoint, index: number) => string;
    /** Maximum rendered axis label length. Omit to render the full formatted label. */
    maxLabelLength?: number;
    /** Format values shown on hover. Defaults to `String`. */
    valueFormatter?: (value: number) => string;
    /** Accessible name describing the data. */
    "aria-label": string;
    /** Extra classes for the wrapper element. */
    className?: string;
}
export declare function RadarChart({ loading, emptyMessage, tone, data, maxValue, size, rings, labelOffset, labelFormatter, maxLabelLength, valueFormatter, "aria-label": ariaLabel, className, ref, ...rest }: RadarChartProps): import("react/jsx-runtime").JSX.Element;
