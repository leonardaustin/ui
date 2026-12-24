import type { DomProps } from "../../lib/domProps";
import { type ChartTone } from "../../lib/seriesColors";
import { type ChartStateProps } from "./ChartState";
export interface HeatmapProps extends ChartStateProps, DomProps<"figure"> {
    "aria-label": string;
    tone?: ChartTone;
    /** Visible table caption and accessible name of the scrolling region. */
    caption: string;
    /** Labels down the left edge, in matrix order. */
    rowLabels: readonly string[];
    /** Labels across the top, in matrix order. */
    columnLabels: readonly string[];
    /** Non-negative readings by row and column. Missing rows, short rows and null readings display a dash for each absent value. */
    values: readonly (readonly (number | null | undefined)[] | undefined)[];
    /** Optional heading above the row labels. */
    rowHeading?: string;
    /** Positive upper bound for the four colour bands; higher readings use the top band. Defaults to the largest reading. */
    max?: number;
    /** Tooltip and accessible name for a numeric cell. Defaults to the displayed number. */
    valueLabel?: (value: number, row: string, column: string) => string;
    /** Tooltip and accessible name for an absent reading. */
    missingLabel?: string;
}
export declare function Heatmap({ loading, emptyMessage, tone, caption, rowLabels, columnLabels, values, rowHeading, max, valueLabel, missingLabel, className, ...props }: HeatmapProps): import("react/jsx-runtime").JSX.Element;
