import { type ChartTone } from "../../lib/seriesColors";
import { type PlotProps } from "./plot";
export interface FunnelStage {
    label: string;
    value: number;
    tone?: ChartTone;
}
export interface FunnelChartProps extends PlotProps {
    tone: ChartTone;
    /** Stages in journey order. Percentages compare each stage with the first. */
    data: readonly FunnelStage[];
    /** Format stage totals. */
    valueFormatter?: (value: number) => string;
}
export declare function FunnelChart({ data, tone, valueFormatter, ...props }: FunnelChartProps): import("react/jsx-runtime").JSX.Element;
