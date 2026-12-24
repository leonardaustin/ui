import type { useLegendState } from "./legend";
export declare function LegendKeys({ legend, label, active, centered, }: {
    legend: ReturnType<typeof useLegendState>;
    label: string;
    active?: string;
    centered?: boolean;
}): import("react/jsx-runtime").JSX.Element;
