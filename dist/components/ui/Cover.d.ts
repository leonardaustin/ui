import { type CoverPreset } from "../../lib/cover";
import type { DomProps } from "../../lib/domProps";
export type { CoverPreset } from "../../lib/cover";
export interface CoverProps extends DomProps<"div"> {
    preset: CoverPreset;
    size?: "sm" | "md";
    caption?: string;
    labels?: readonly string[];
}
export declare function Cover({ preset, size, caption, labels, className, ...props }: CoverProps): import("react/jsx-runtime").JSX.Element;
export interface CoverPickerProps extends DomProps<"div"> {
    label: string;
    name?: string;
    value: CoverPreset;
    onValueChange: (preset: CoverPreset) => void;
}
export declare function CoverPicker({ label, name, value, onValueChange, className, ...props }: CoverPickerProps): import("react/jsx-runtime").JSX.Element;
