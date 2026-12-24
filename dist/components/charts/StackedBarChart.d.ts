import type { DomProps } from "../../lib/domProps";
import { type ChartTone } from "../../lib/seriesColors";
import { type ChartGridLines } from "./ChartGrid";
import { type ChartStateProps } from "./ChartState";
export interface StackedBarChartDatum {
    date: string;
    [key: string]: number | string;
}
export interface StackedBarChartSegment {
    tone?: ChartTone;
    key: string;
    label: string;
    opacity?: number;
}
export interface StackedBarChartTooltipRow {
    /** Inherit the segment colour by key unless tone is supplied. */
    key?: string;
    tone?: ChartTone;
    label: string;
    value: number;
}
export interface StackedBarChartProps extends ChartStateProps, DomProps<"svg"> {
    gridLines?: ChartGridLines;
    fillStyle?: "solid" | "gradient";
    /** One entry per bar, with a `date` label and a numeric value for each segment `key`. */
    data: StackedBarChartDatum[];
    /** Activate a bar by click, Enter or Space. Receives the original datum and its index in data. */
    onDatumActivate?: (datum: StackedBarChartDatum, index: number) => void;
    /** Stack layers in order; each maps a `key` in `data` to a `label` and optional `tone` and `opacity`. */
    segments: StackedBarChartSegment[];
    /** Defaults to 220. Auto uses one third of the chart width, from 160 to 400px. */
    height?: number | "auto";
    /** Accessible name describing the data. */
    "aria-label": string;
    /** Build custom hover rows from the datum and visible segments. Defaults to one row per visible segment. */
    tooltipRows?: (item: StackedBarChartDatum, visible: readonly StackedBarChartSegment[]) => StackedBarChartTooltipRow[];
    /** Format Y-axis labels. Defaults to compact `k`/`M` formatting. */
    valueFormatter?: (value: number) => string;
    /** Format values in the hover tooltip. */
    tooltipValueFormatter?: (value: number) => string;
    /** Maximum number of X-axis labels to show. */
    xLabelCount?: number;
    /** Preferred gap between bars. The chart reduces this automatically if dense. */
    barGap?: number;
    /** Minimum bar width before the gap is reduced. */
    minBarWidth?: number;
    /** Extra classes for the `<svg>`. */
    className?: string;
}
export declare function StackedBarChart({ gridLines, fillStyle, loading, emptyMessage, data, onDatumActivate, segments: allSegments, height, "aria-label": ariaLabel, tooltipRows, valueFormatter, tooltipValueFormatter, xLabelCount, barGap, minBarWidth, className, ref, ...rest }: StackedBarChartProps): import("react/jsx-runtime").JSX.Element;
