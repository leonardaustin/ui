import { type ChartGridLines } from "./ChartGrid";
import { type axes } from "./plot";
export declare function PlotAxes({ scale, gridLines, }: {
    gridLines?: ChartGridLines;
    scale: ReturnType<typeof axes>;
}): import("react/jsx-runtime").JSX.Element;
export declare function PlotTip({ plot, x, y, lines, colors, }: {
    plot: {
        width: number;
        height: number;
    };
    x: number;
    y: number;
    lines: string[];
    colors?: (string | undefined)[];
}): import("react/jsx-runtime").JSX.Element;
