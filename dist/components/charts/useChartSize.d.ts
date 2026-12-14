import { type Ref, type RefCallback, type RefObject } from "react";
export declare function useChartSize(ref: RefObject<SVGSVGElement | HTMLDivElement | null>): {
    width: number;
    height: number;
} | undefined;
export declare function useBarChartSize(ref: Ref<SVGSVGElement> | undefined): {
    rootRef: RefCallback<SVGSVGElement>;
    size: {
        width: number;
        height: number;
    } | undefined;
    viewBoxWidth: number;
};
