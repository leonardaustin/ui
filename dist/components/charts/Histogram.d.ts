import { type ChartTone } from "../../lib/seriesColors";
import { type PlotProps } from "./plot";
export interface HistogramProps extends PlotProps {
    /** Raw numeric observations. The last interval includes the maximum. */
    data: readonly number[];
    /** Number of equal-width intervals. Defaults to the square root of the sample count, capped at 40. */
    bins?: number;
    tone: ChartTone;
    /** Format interval boundaries on the horizontal axis and in tooltips. */
    valueFormatter?: (value: number) => string;
}
export declare function Histogram({ data, bins, tone, valueFormatter, ...props }: HistogramProps): import("react/jsx-runtime").JSX.Element;
