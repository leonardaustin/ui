import { type Ref } from "react";
export declare function useChartSize<T extends SVGSVGElement | HTMLDivElement>(ref?: Ref<T>): {
    rootRef: (node: T | null) => (() => void) | undefined;
    size: {
        width: number;
        height: number;
    } | undefined;
    viewBoxWidth: number;
};
export declare const useBarChartSize: (ref?: Ref<SVGSVGElement> | undefined) => {
    rootRef: (node: SVGSVGElement | null) => (() => void) | undefined;
    size: {
        width: number;
        height: number;
    } | undefined;
    viewBoxWidth: number;
};
