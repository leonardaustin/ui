import type { DomProps } from "../../lib/domProps";
import { type ChartTone } from "../../lib/seriesColors";
import { type ChartGridLines } from "./ChartGrid";
import { type ChartStateProps } from "./ChartState";
export interface BarChartDatum {
    label: string;
    value: number;
}
export interface BarChartProps extends ChartStateProps, DomProps<"svg"> {
    gridLines?: ChartGridLines;
    fillStyle?: "solid" | "gradient";
    tone: ChartTone;
    /** Bars to draw top to bottom, each with a `label` and numeric `value`. */
    data: BarChartDatum[];
    /** Activate a bar by click, Enter or Space. Receives the original datum and its index in data. */
    onDatumActivate?: (datum: BarChartDatum, index: number) => void;
    /** Total chart height in SVG units; rows scale to fit. Defaults to the natural height from `barHeight` and `gap`. */
    height?: number;
    /** Explicit domain maximum. Defaults to the largest positive value. */
    maxValue?: number;
    /** Format values shown at the end of each bar. */
    valueFormatter?: (value: number) => string;
    /** Format left-side labels before optional truncation. */
    labelFormatter?: (label: string, datum: BarChartDatum, index: number) => string;
    /** Maximum label length before fitting the text to a scaled label column. */
    maxLabelLength?: number;
    /** Width reserved for left-side labels in the SVG viewBox. */
    labelWidth?: number;
    /** Width reserved for right-side values in the SVG viewBox. */
    valueWidth?: number;
    /** Natural row height before the optional height prop scales the chart. */
    barHeight?: number;
    /** Natural gap between rows before the optional height prop scales the chart. */
    gap?: number;
    /** Accessible name describing the data. */
    "aria-label": string;
    /** Extra classes for the `<svg>`. */
    className?: string;
}
export declare function BarChart({ gridLines, fillStyle, loading, emptyMessage, tone, data, onDatumActivate, height, maxValue, valueFormatter, labelFormatter, maxLabelLength, labelWidth, valueWidth, barHeight, gap, "aria-label": ariaLabel, className, ref, ...rest }: BarChartProps): import("react/jsx-runtime").JSX.Element;
