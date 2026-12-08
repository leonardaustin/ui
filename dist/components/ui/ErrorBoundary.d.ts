import { Component, type ErrorInfo, type ReactNode } from "react";
/** Props for ErrorBoundary. */
export interface ErrorBoundaryProps {
    children: ReactNode;
    /** Render a custom recovery UI. Call reset to retry rendering the children. */
    fallback?: (props: {
        error: unknown;
        reset: () => void;
    }) => ReactNode;
}
interface State {
    hasError: boolean;
    error: Error | null;
}
export declare class ErrorBoundary extends Component<ErrorBoundaryProps, State> {
    state: State;
    static getDerivedStateFromError(error: Error): State;
    componentDidCatch(error: Error, info: ErrorInfo): void;
    private reset;
    render(): string | number | bigint | boolean | import("react/jsx-runtime").JSX.Element | Iterable<ReactNode> | Promise<string | number | bigint | boolean | import("react").ReactPortal | import("react").ReactElement<unknown, string | import("react").JSXElementConstructor<any>> | Iterable<ReactNode> | null | undefined> | null | undefined;
}
export {};
