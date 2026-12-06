import type { KeyboardEvent } from "react";
export declare function getBarActivationProps<T>(activate: ((datum: T, index: number) => void) | undefined, datum: T, index: number): {
    onClick?: undefined;
    onKeyDown?: undefined;
} | {
    onClick: () => void;
    onKeyDown(event: KeyboardEvent<SVGGElement>): void;
};
export declare function getBarAxisLayout(labels: string[], cap: number, measuredWidth: number | undefined, padding: {
    left: number;
    right: number;
}): {
    left: number;
    plotWidth: number;
    indices: Set<number>;
};
