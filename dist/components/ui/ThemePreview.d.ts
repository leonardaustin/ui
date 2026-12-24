import type { LucideIcon } from "lucide-react";
import type { DomProps } from "../../lib/domProps";
export interface ThemePreviewProps extends Omit<DomProps<"button">, "type" | "children" | "onClick"> {
    /** Text shown beneath the preview swatch. */
    label: string;
    /** Highlights the card with the accent border as the selected theme. */
    active: boolean;
    /** Use lg for a taller colour sample in a theme gallery. */
    size?: "md" | "lg";
    /** Icon component rendered before the label. */
    icon?: LucideIcon;
    /** Swatch colors: `bg` is the swatch background, `fg` the bar drawn inside it. */
    preview: {
        bg?: string;
        fg?: string;
    };
    /** Called when the card is clicked. */
    onClick?: () => void;
    /** Extra classes for the button element. */
    className?: string;
}
export declare function ThemePreview({ label, active, size, icon: Icon, preview, onClick, className, ref, ...rest }: ThemePreviewProps): import("react/jsx-runtime").JSX.Element;
