import { type ChartGridLines } from "./ChartGrid";
import { type PlotProps } from "./plot";
import type { StackedBarChartDatum, StackedBarChartSegment } from "./StackedBarChart";
export interface SeriesProps extends PlotProps {
    gridLines?: ChartGridLines;
    /** Ordered rows with a date label and numeric fields matching the series keys. */
    data: readonly StackedBarChartDatum[];
    /** Series in drawing order. Each has a key, label and optional tone. */
    series: readonly StackedBarChartSegment[];
    /** Format axis values and tooltip readings. */
    valueFormatter?: (value: number) => string;
}
export declare function SeriesChart({ gridLines, data, series: allSeries, valueFormatter, stacked, startAtZero, ...props }: SeriesProps & {
    stacked?: boolean;
    startAtZero?: boolean;
}): import("react/jsx-runtime").JSX.Element;
