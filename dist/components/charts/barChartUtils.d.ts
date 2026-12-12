import { type SVGProps } from "react";
export declare function useBarNavigation<T>(data: T[], activate: ((datum: T, index: number) => void) | undefined, svgProps: SVGProps<SVGSVGElement>): {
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
