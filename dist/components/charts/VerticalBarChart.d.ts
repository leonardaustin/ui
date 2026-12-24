import type { DomProps } from "../../lib/domProps";
import { type ChartTone } from "../../lib/seriesColors";
import { type ChartGridLines } from "./ChartGrid";
import { type ChartStateProps } from "./ChartState";
export interface VerticalBarChartDatum {
    tone?: ChartTone;
    label: string;
    value: number;
}
export interface VerticalBarChartProps extends ChartStateProps, DomProps<"svg"> {
    gridLines?: ChartGridLines;
    tone: ChartTone;
    /** Bars to draw left to right, each with a `label`, numeric `value`, and optional `tone`. */
    data: VerticalBarChartDatum[];
    /** Activate a bar by click, Enter or Space. Receives the original datum and its index in data. */
    onDatumActivate?: (datum: VerticalBarChartDatum, index: number) => void;
    /** Chart height in SVG units; the width scales to the container. Defaults to 180. */
    height?: number;
    /** Explicit domain maximum. Defaults to the largest positive value. */
    maxValue?: number;
    /** Format Y-axis labels. Defaults to compact `k`/`M` formatting. */
    valueFormatter?: (value: number) => string;
    /** Format the hover value. Falls back to locale-grouped numbers. */
    tooltipValueFormatter?: (value: number) => string;
    /** Format X-axis labels before optional truncation. */
    labelFormatter?: (label: string, datum: VerticalBarChartDatum, index: number) => string;
    /** Maximum rendered X-axis label length. Omit to render the full label. */
    maxLabelLength?: number;
    /** Maximum number of X-axis labels to show. */
    xLabelCount?: number;
    /** Preferred gap between bars. The chart reduces this automatically if dense. */
    barGap?: number;
    /** Minimum bar width before the gap is reduced. */
    minBarWidth?: number;
    /** Accessible name describing the data. */
    "aria-label": string;
    /** Extra classes for the `<svg>`. */
    className?: string;
}
export declare function VerticalBarChart({ gridLines, loading, emptyMessage, tone, data, onDatumActivate, height, maxValue, valueFormatter, tooltipValueFormatter, labelFormatter, maxLabelLength, xLabelCount, barGap, minBarWidth, "aria-label": ariaLabel, className, ref, ...rest }: VerticalBarChartProps): import("react/jsx-runtime").JSX.Element;
