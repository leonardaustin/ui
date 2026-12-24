import { type ReactNode } from "react";
import { type EmptyStateSpec } from "../components/ui/EmptyState";
export declare function useMasterDetail<T extends {
    id: string;
}>({ items, param, viewParam, title, empty, }: {
    items: readonly T[];
    param: string;
    viewParam?: string;
    title: (item: T) => string;
    empty?: EmptyStateSpec;
}): {
    current: T | undefined;
    enabled: boolean;
    open: (item: T) => void;
    clear: () => void;
    reset: {
        [param]: string | null;
    };
    panel: (renderDetail: (item: T) => ReactNode) => import("react/jsx-runtime").JSX.Element;
    actions: {
        icon: import("lucide-react").LucideIcon;
        label: string;
        onClick: () => void;
    }[];
};
