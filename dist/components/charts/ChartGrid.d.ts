export type ChartGridLines = "none" | "horizontal" | "vertical" | "both";
interface GridProps {
    gridLines: ChartGridLines;
    left: number;
    right: number;
    top: number;
    bottom: number;
    x: number[];
    y: number[];
}
export declare function ChartGrid({ gridLines, left, right, top, bottom, x, y, }: GridProps): import("react/jsx-runtime").JSX.Element | null;
export declare function ValueGrid({ min, max, format, gridLines, ...grid }: Omit<GridProps, "y" | "gridLines"> & {
    gridLines?: ChartGridLines;
    min?: number;
    max: number;
    format: (value: number) => string;
}): import("react/jsx-runtime").JSX.Element;
export {};
