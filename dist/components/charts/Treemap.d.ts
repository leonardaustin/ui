import { type PlotProps } from "./plot";
export interface TreemapItem {
    label: string;
    value: number;
    color?: string;
}
export interface TreemapProps extends PlotProps {
    /** Positive weights. Each tile receives its share of the available area. */
    data: readonly TreemapItem[];
    /** Format values for tile labels and tooltips. */
    valueFormatter?: (value: number) => string;
}
export declare function Treemap({ data, valueFormatter, ...props }: TreemapProps): import("react/jsx-runtime").JSX.Element;
