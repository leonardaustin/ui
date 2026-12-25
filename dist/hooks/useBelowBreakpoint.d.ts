declare const breakpoints: {
    sm: {
        subscribe(notify: () => void): () => void;
        matches: () => boolean;
    };
    md: {
        subscribe(notify: () => void): () => void;
        matches: () => boolean;
    };
    lg: {
        subscribe(notify: () => void): () => void;
        matches: () => boolean;
    };
};
export declare function useBelowBreakpoint(breakpoint?: keyof typeof breakpoints): boolean;
export {};
