import { type SeriesProps } from "./SeriesChart";
export interface LineChartProps extends SeriesProps {
    /** Include zero in the vertical range. */
    startAtZero?: boolean;
}
export declare function LineChart(props: LineChartProps): import("react/jsx-runtime").JSX.Element;
