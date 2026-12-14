import { type PlotProps } from "./plot";
export interface FunnelStage {
    label: string;
    value: number;
    color?: string;
}
export interface FunnelChartProps extends PlotProps {
    /** Stages in journey order. Percentages compare each stage with the first. */
    data: readonly FunnelStage[];
    /** Format stage totals. */
    valueFormatter?: (value: number) => string;
}
export declare function FunnelChart({ data, valueFormatter, ...props }: FunnelChartProps): import("react/jsx-runtime").JSX.Element;
