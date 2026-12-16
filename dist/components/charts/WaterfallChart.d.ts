import type { ReactNode } from "react";
import { type Tone } from "../../lib/tones";
export interface WaterfallItem {
    id: string;
    label: string;
    description?: string;
    offset: number;
    duration: number;
    error?: boolean;
    /** Bar and icon colour. Defaults to accent, or red for errors. */
    tone?: Tone;
    icon?: ReactNode;
    barStyle?: "solid" | "striped" | "active" | "none";
    /** Replaces the formatted duration at the end of the row. */
    statusLabel?: string;
    /** Set false for rows with no selection action. */
    selectable?: boolean;
}
export interface WaterfallChartProps {
    items: readonly WaterfallItem[];
    duration: number;
    formatDuration: (value: number) => string;
    selectedId?: string;
    onSelect: (id: string | undefined) => void;
    label: string;
}
/** All offsets and durations use the same units. A second click clears selection. */
export declare function WaterfallChart({ items, duration, formatDuration, selectedId, onSelect, label, }: WaterfallChartProps): import("react/jsx-runtime").JSX.Element;
