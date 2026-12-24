import { type ReactNode } from "react";
import type { Theme } from "../../providers/ThemeContext";
export interface PreviewFrameProps {
    /** Accessible name describing the preview. */
    title: string;
    /** Frame width in pixels, or "100%" to fill the available space without scaling. */
    width?: number | "100%";
    /** Use this theme's classes instead of mirroring the host classes and inline styles. */
    theme?: Theme;
    /** Replace the frame root's inline declarations, including any custom properties. */
    rootStyle?: Record<string, string>;
    /**
     * Frame height in pixels, or "content" to follow the document's natural height.
     * With "content", children must avoid viewport-height sizing such as min-h-svh.
     * AppShell is handled automatically.
     */
    height?: number | "content";
    /** Keep the requested viewport size and scale it down to fit narrower containers. */
    fitToWidth?: boolean;
    /** Leave space around content that isn't a whole page. */
    padded?: boolean;
    children: ReactNode;
}
/** Give children their own viewport while keeping the parent React context. */
export declare function PreviewFrame({ title, width, height, fitToWidth: fit, padded, theme, rootStyle, children, }: PreviewFrameProps): import("react/jsx-runtime").JSX.Element;
