import { type ChartTone } from "../../lib/seriesColors";
import { type PlotProps } from "./plot";
export interface SankeyLink {
    source: string;
    target: string;
    value: number;
    tone?: ChartTone;
}
export interface SankeyChartProps extends PlotProps {
    /** Positive flows between named nodes. Links must form a directed acyclic graph. */
    links: readonly SankeyLink[];
    /** Column headings in left-to-right order. */
    columnLabels?: readonly string[];
    /** Colours keyed by node name. Ribbons blend between their endpoints unless given a colour. */
    nodeTones?: Readonly<Record<string, ChartTone>>;
    /** Format flow values and totals in node labels and tooltips. */
    valueFormatter?: (n: number) => string;
}
export declare function SankeyChart({ links, columnLabels, nodeTones, valueFormatter, ...props }: SankeyChartProps): import("react/jsx-runtime").JSX.Element;
