import { type SVGProps } from "react";
type Axis = "horizontal" | "vertical";
export interface ChartNavigation {
    orientation?: Axis | "grid";
    first?: number;
    move?: (index: number, step: number, axis: Axis) => number;
}
export declare function useBarNavigation<T>(data: T[], activate: ((datum: T, index: number) => void) | undefined, svgProps: SVGProps<SVGSVGElement>, { orientation, first, move }?: ChartNavigation): {
    hoverIndex: number | null;
    setHoverIndex: import("react").Dispatch<import("react").SetStateAction<number | null>>;
    chartProps: SVGProps<SVGSVGElement>;
    barProps: (index: number) => SVGProps<SVGGElement>;
};
export declare function getBarAxisLayout(labels: string[], cap: number, measuredWidth: number | undefined, padding: {
    left: number;
    right: number;
}): {
    left: number;
    plotWidth: number;
    indices: Set<number>;
};
export {};
