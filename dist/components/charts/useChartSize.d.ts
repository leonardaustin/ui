import { type RefObject } from "react";
export declare function useChartSize(ref: RefObject<SVGSVGElement | null>): {
    width: number;
    height: number;
} | undefined;
