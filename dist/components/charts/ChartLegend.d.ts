import { type ReactNode } from "react";
import type { DomProps } from "../../lib/domProps";
import type { StackedBarChartSegment } from "./StackedBarChart";
export interface ChartLegendProps extends DomProps<"div"> {
    segments: readonly StackedBarChartSegment[];
    /** Wrap a LineChart, BarLineChart, StackedAreaChart, StackedBarChart or ScatterChart to control its series. */
    children?: ReactNode;
    /** Keep the original axis ranges when series are hidden. */
    preserveDomain?: boolean;
    /** Accessible group name. Defaults to the wrapped chart's accessible label followed by "series". */
    "aria-label"?: string;
}
export declare function ChartLegend({ segments, children, preserveDomain, "aria-label": ariaLabel, className, ...props }: ChartLegendProps): import("react/jsx-runtime").JSX.Element;
