import type { ToolbarSlots } from "./Toolbar";
type FilterSlot = NonNullable<ToolbarSlots["filters"]>[number];
export declare function activeValues(filter: FilterSlot): string[];
export declare function filteredEmpty(toolbar?: ToolbarSlots): {
    icon: import("lucide-react").LucideIcon;
    title: string;
    action: {
        label: string;
        onClick: () => void;
    };
} | undefined;
export {};
