import type { StackedBarChartSegment } from "./StackedBarChart";
export interface ChartLegendProps {
    segments: readonly StackedBarChartSegment[];
}
export declare function ChartLegend({ segments }: ChartLegendProps): import("react/jsx-runtime").JSX.Element;
