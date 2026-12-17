import type { ReactNode } from "react";
export type DataStateProps<T = unknown> = {
    data?: T;
    loading?: "skeleton" | "inline";
    error?: string | Error | null;
    children: (data: T) => ReactNode;
} & ({
    status: "loading";
    onRetry?: () => void;
} | {
    status: "error";
    onRetry: () => void;
} | {
    status: "ready";
    data: T;
    onRetry?: () => void;
});
export declare function DataState<T>(props: DataStateProps<T>): string | number | bigint | boolean | import("react/jsx-runtime").JSX.Element | Iterable<ReactNode> | Promise<string | number | bigint | boolean | import("react").ReactPortal | import("react").ReactElement<unknown, string | import("react").JSXElementConstructor<any>> | Iterable<ReactNode> | null | undefined> | null | undefined;
