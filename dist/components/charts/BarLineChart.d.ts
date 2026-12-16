import { type PlotProps } from "./plot";
import type { StackedBarChartDatum, StackedBarChartSegment } from "./StackedBarChart";
export interface BarLineChartProps extends PlotProps {
    /** Ordered categories with a `date` label and numeric fields for both series keys. */
    data: readonly StackedBarChartDatum[];
    /** Key, label and colour for the signed bars on the left axis. */
    bar: StackedBarChartSegment;
    /** Key, label and colour for the line on the independent right axis. */
    line: StackedBarChartSegment;
    /** Format left-axis ticks and bar readings. */
    barValueFormatter?: (value: number) => string;
    /** Format right-axis ticks and line readings. */
    lineValueFormatter?: (value: number) => string;
}
export declare function BarLineChart({ data, bar, line, barValueFormatter, lineValueFormatter, ...props }: BarLineChartProps): import("react/jsx-runtime").JSX.Element;
