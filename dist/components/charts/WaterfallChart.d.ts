import { type ReactNode } from "react";
import type { DomProps } from "../../lib/domProps";
import { type ChartTone } from "../../lib/seriesColors";
import { type ChartStateProps } from "./ChartState";
export interface WaterfallSegment {
    label: string;
    duration: number;
    tone?: ChartTone;
    fill?: "solid" | "gradient" | "striped";
}
/** Segments run consecutively from the absolute offset. */
export interface WaterfallInterval {
    label: string;
    offset: number;
    segments: readonly WaterfallSegment[];
    /** Named intervals without an action inherit row selection. */
    onSelect?: () => void;
    selected?: boolean;
}
export interface WaterfallAxis {
    start?: number;
    end?: number;
    /** Positive spacing in the same units as the row offsets. */
    tick: number;
    formatTick?: (time: number) => string;
    compact?: boolean;
    /** Consecutive rows with the same key share a disclosure. */
    groups?: Record<string, {
        label: string;
        expanded: boolean;
        onToggle: () => void;
    }>;
    cursor?: {
        label: string;
        value?: number;
        step?: number;
        format?: (time: number) => string;
        onChange: (time: number | undefined) => void;
    };
}
export interface WaterfallItem {
    id: string;
    label: string;
    description?: string;
    offset: number;
    duration: number;
    error?: boolean;
    /** Bar and icon colour. Defaults to accent, or red for errors. */
    tone?: ChartTone;
    icon?: ReactNode;
    barStyle?: "solid" | "striped" | "active" | "none";
    /** Replaces the formatted duration at the end of the row. */
    statusLabel?: string;
    /** Set false for rows with no selection action. */
    selectable?: boolean;
    /** On a time axis, replaces the single bar with timed attempts. */
    intervals?: readonly WaterfallInterval[];
    group?: string;
    lanes?: readonly WaterfallItem[];
}
export interface WaterfallChartProps extends ChartStateProps, Omit<DomProps<"div">, "onSelect"> {
    "aria-label": string;
    /** Rows with unique IDs. With an axis, rows may include intervals and child lanes. */
    items: readonly WaterfallItem[];
    /** Total time in the same units as offsets, segments and ticks. */
    duration: number;
    /** Format row durations and, by default, ruler labels. */
    formatDuration: (value: number) => string;
    /** ID of the highlighted row. */
    selectedId?: string;
    /** Receives the row ID, or undefined when the selected row is activated again. */
    onSelect: (id: string | undefined) => void;
    /** Visible heading above the row labels. */
    label: string;
    /** Add a time ruler, optional window, groups and inspection cursor. */
    axis?: WaterfallAxis;
}
/** All offsets and durations use the same units. A second click clears selection. */
export declare function WaterfallChart(chart: WaterfallChartProps): import("react/jsx-runtime").JSX.Element | null;
