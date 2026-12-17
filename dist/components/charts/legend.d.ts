import { type KeyboardEvent, type MouseEvent } from "react";
import type { StackedBarChartSegment } from "./StackedBarChart";
type LegendItem = StackedBarChartSegment & {
    value?: string;
    color: string;
};
type Mode = "isolate" | "toggle" | "highlight";
export declare function useLegendState(items: readonly LegendItem[], mode: Mode, preserveDomain?: boolean): {
    items: readonly LegendItem[];
    byKey: Map<string, LegendItem>;
    mode: Mode;
    hidden: ReadonlySet<string>;
    preserveDomain: boolean;
    active: string | undefined;
    pinned: string | null;
    setHighlight: import("react").Dispatch<import("react").SetStateAction<string | null>>;
    activate: (key: string, event: MouseEvent<HTMLButtonElement> | KeyboardEvent<HTMLButtonElement>) => void;
    showAll: () => void;
    filtered: boolean;
    dimmed: (key: string) => boolean;
    markProps: (key: string) => {
        onPointerEnter: () => void;
        onPointerLeave: () => void;
    };
};
export declare const LegendContext: import("react").Context<{
    items: readonly LegendItem[];
    byKey: Map<string, LegendItem>;
    mode: Mode;
    hidden: ReadonlySet<string>;
    preserveDomain: boolean;
    active: string | undefined;
    pinned: string | null;
    setHighlight: import("react").Dispatch<import("react").SetStateAction<string | null>>;
    activate: (key: string, event: MouseEvent<HTMLButtonElement> | KeyboardEvent<HTMLButtonElement>) => void;
    showAll: () => void;
    filtered: boolean;
    dimmed: (key: string) => boolean;
    markProps: (key: string) => {
        onPointerEnter: () => void;
        onPointerLeave: () => void;
    };
} | null>;
export declare function useChartLegend(): {
    items: readonly LegendItem[];
    byKey: Map<string, LegendItem>;
    mode: Mode;
    hidden: ReadonlySet<string>;
    preserveDomain: boolean;
    active: string | undefined;
    pinned: string | null;
    setHighlight: import("react").Dispatch<import("react").SetStateAction<string | null>>;
    activate: (key: string, event: MouseEvent<HTMLButtonElement> | KeyboardEvent<HTMLButtonElement>) => void;
    showAll: () => void;
    filtered: boolean;
    dimmed: (key: string) => boolean;
    markProps: (key: string) => {
        onPointerEnter: () => void;
        onPointerLeave: () => void;
    };
} | null;
export {};
