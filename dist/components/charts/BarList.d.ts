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
    valueFormatter?: (value: number) => string;
}
export declare function BarList({ "aria-label": label, data, tone, valueFormatter, loading, emptyMessage, className, ...props }: BarListProps): import("react/jsx-runtime").JSX.Element;
