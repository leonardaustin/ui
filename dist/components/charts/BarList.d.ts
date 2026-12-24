import type { DomProps } from "../../lib/domProps";
import { type ChartTone } from "../../lib/seriesColors";
import { type ChartStateProps } from "./ChartState";
export interface BarListProps extends DomProps<"ol">, ChartStateProps {
    /** Accessible name for the ranking. */
    "aria-label": string;
    /** Non-negative readings, ranked from highest to lowest. */
    data: readonly {
        label: string;
        value: number;
    }[];
    /** Shared tone for the ranked measure. */
    tone: ChartTone;
    /** Place the bar between label and value when the list is at least 20rem wide. */
    layout?: "stacked" | "inline";
    valueFormatter?: (value: number) => string;
}
export declare function BarList({ "aria-label": label, data, tone, layout, valueFormatter, loading, emptyMessage, className, ...props }: BarListProps): import("react/jsx-runtime").JSX.Element;
