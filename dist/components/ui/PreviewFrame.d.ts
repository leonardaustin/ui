import { type ReactNode } from "react";
export interface PreviewFrameProps {
    /** Accessible name describing the preview. */
    title: string;
    /** Frame width in pixels, limited by the available space. */
    width?: number;
    /** Frame height in pixels. */
    height?: number;
    /** Keep the requested viewport size and scale it down to fit narrower containers. */
    fitToWidth?: boolean;
    children: ReactNode;
}
/** Give children their own viewport while keeping the parent React context. */
export declare function PreviewFrame({ title, width, height, fitToWidth, children, }: PreviewFrameProps): import("react/jsx-runtime").JSX.Element;
