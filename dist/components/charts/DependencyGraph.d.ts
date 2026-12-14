import type { ReactNode } from "react";
import { type Tone } from "../../lib/tones";
export interface DependencyNode {
    id: string;
    label: string;
    dependsOn: readonly string[];
    description?: string;
    tone?: Tone;
    icon?: ReactNode;
    selectable?: boolean;
}
export interface DependencyGraphProps {
    /** Unique IDs with dependencies forming a directed acyclic graph. */
    nodes: readonly DependencyNode[];
    /** Accessible name for the graph. */
    label: string;
    /** Enables selection except on nodes with selectable set to false. */
    onSelect?: (id: string) => void;
}
export declare function DependencyGraph({ nodes, label, onSelect, }: DependencyGraphProps): import("react/jsx-runtime").JSX.Element | null;
