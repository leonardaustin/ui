import type { DomProps } from "../../lib/domProps";
import { type Tone } from "../../lib/tones";
export type StatusDotProps = DomProps<"span"> & ({
    label: string;
} | {
    "aria-label": string;
    label?: string;
}) & {
    tone: Tone | "default";
    /** Additional utility classes for the root element. */
    className?: string;
    /** Show an animated ring around the dot. */
    pulse?: boolean;
};
export declare function StatusDot({ tone, label, className, pulse, ref, ...rest }: StatusDotProps): import("react/jsx-runtime").JSX.Element;
