import { type ChartTone } from "../../lib/seriesColors";
import { type ChartGridLines } from "./ChartGrid";
import { type AxisTitles, type PlotProps } from "./plot";
export interface ScatterPoint {
    x: number;
    y: number;
    label?: string;
    /** Bubble area is proportional to this positive quantity. Omit for a fixed dot. */
    size?: number;
    /** Matching ChartLegend key for group visibility and colour. */
    group?: string;
    tone?: ChartTone;
}
export interface ScatterChartProps extends PlotProps, AxisTitles {
    gridLines?: ChartGridLines;
    tone?: ChartTone;
    /** Numeric coordinates, with optional labels, colours and bubble sizes. */
    data: readonly ScatterPoint[];
    /** A log scale spaces equal ratios evenly and omits non-positive x values. */
    xScale?: "linear" | "log";
    /** Radius in pixels for the largest bubble, limited by the available space. */
    maxBubbleRadius?: number;
    /** Format the bubble size line in tooltips and accessible names. */
    sizeFormatter?: (size: number) => string;
    /** Format the horizontal axis and horizontal tooltip value. */
    xFormatter?: (n: number) => string;
    /** Format the vertical axis and vertical tooltip value. */
    yFormatter?: (n: number) => string;
}
export declare function ScatterChart({ gridLines, data, xScale, maxBubbleRadius, sizeFormatter, xFormatter, yFormatter, tone, xLabel, yLabel, ...props }: ScatterChartProps): import("react/jsx-runtime").JSX.Element;
