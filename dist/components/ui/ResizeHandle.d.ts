interface ResizeHandleProps {
    controls: string;
    showGrip?: boolean;
    label?: string;
    side?: "left" | "right";
    value: number;
    min: number;
    max: number;
    fraction?: boolean;
    onResize: (next: number | null) => void;
    onResizing?: (active: boolean) => void;
}
export declare function ResizeHandle({ controls, showGrip, label, side, value, min, max, fraction, onResize, onResizing, }: ResizeHandleProps): import("react/jsx-runtime").JSX.Element;
export {};
