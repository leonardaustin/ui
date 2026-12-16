import { type PlotProps } from "./plot";
export interface CalendarReading {
    date: string;
    value: number;
}
export interface CalendarHeatmapProps extends PlotProps {
    /** Daily counts keyed by YYYY-MM-DD. Repeated dates are summed and missing days between readings are shown as zero. */
    data: readonly CalendarReading[];
    /** First day of each column. 0 is Sunday and 1 is Monday. */
    weekStartsOn?: 0 | 1;
    /** Colour token or CSS colour for the highest intensity. */
    color?: string;
    /** Format daily counts for tooltips and accessible names. */
    valueFormatter?: (n: number) => string;
}
export declare function CalendarHeatmap({ data, weekStartsOn, color, height, valueFormatter, ...props }: CalendarHeatmapProps): import("react/jsx-runtime").JSX.Element;
