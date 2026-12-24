type Surface = "card" | "dialog" | "side-sheet" | "detail-panel" | "table-page" | "nav";
export declare const SurfaceContext: import("react").Context<Surface | null>;
export declare const OverlayBodyContext: import("react").Context<boolean>;
export declare function useSurface(): Surface | null;
export {};
