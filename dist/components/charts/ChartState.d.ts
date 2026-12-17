import { type ReactElement } from "react";
export interface ChartStateProps {
    /** Replace the plot while readings are loading. */
    loading?: boolean;
    /** Shown when no readings can be plotted. Defaults to "No data". */
    emptyMessage?: string;
}
export declare function chartState({ loading, emptyMessage }: ChartStateProps, label?: string, height?: number, announce?: boolean): import("react/jsx-runtime").JSX.Element;
export declare function svgState(state: ChartStateProps, label: string | undefined, height: number, root: ReactElement<{
    height?: number | string;
    width?: string | number;
}>, announce?: boolean): ReactElement<{
    height?: number | string;
    width?: string | number;
}, string | import("react").JSXElementConstructor<any>>;
