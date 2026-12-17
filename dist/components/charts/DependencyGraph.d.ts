import type { ReactNode } from "react";
import type { DomProps } from "../../lib/domProps";
import { type ChartTone } from "../../lib/seriesColors";
import { type ChartStateProps } from "./ChartState";
export interface DependencyNode {
    id: string;
    label: string;
    dependsOn: readonly string[];
    description?: string;
    tone?: ChartTone;
    icon?: ReactNode;
    selectable?: boolean;
}
export interface DependencyGraphProps extends ChartStateProps, Omit<DomProps<"div">, "onSelect"> {
    pattern?: "none" | "dots";
    "aria-label": string;
    /** Unique IDs with dependencies forming a directed acyclic graph. */
    nodes: readonly DependencyNode[];
    /** Enables selection except on nodes with selectable set to false. */
    onSelect?: (id: string) => void;
}
export declare function DependencyGraph({ loading, emptyMessage, pattern, nodes, className, "aria-label": ariaLabel, onSelect, ...props }: DependencyGraphProps): import("react/jsx-runtime").JSX.Element | null;
