import { type LucideIcon } from "lucide-react";
import type { ActionSpec } from "../../lib/actions";
import type { DomProps } from "../../lib/domProps";
export interface EmptyStateSpec {
    icon: LucideIcon;
    title: string;
    description?: string;
    action?: ActionSpec;
}
export type EmptyStateProps = DomProps<"div"> & EmptyStateSpec & {
    size?: "default" | "inline";
} & ({
    variant?: "default";
    onRetry?: never;
} | {
    variant: "error";
    onRetry: () => void;
});
export declare function EmptyState({ variant, onRetry, size, icon, title, description, action, className, ref, ...rest }: EmptyStateProps): import("react/jsx-runtime").JSX.Element;
