import { type axes } from "./plot";
export declare function PlotAxes({ scale }: {
    scale: ReturnType<typeof axes>;
}): import("react/jsx-runtime").JSX.Element;
export declare function PlotTip({ plot, x, y, lines, }: {
    plot: {
        width: number;
        height: number;
    };
    x: number;
    y: number;
    lines: string[];
}): import("react/jsx-runtime").JSX.Element;
export declare function PlotEmpty({ message }: {
    message?: string;
}): import("react/jsx-runtime").JSX.Element;
