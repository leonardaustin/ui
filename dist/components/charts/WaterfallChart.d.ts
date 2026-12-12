export interface WaterfallItem {
    id: string;
    label: string;
    description?: string;
    offset: number;
    duration: number;
    error?: boolean;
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
