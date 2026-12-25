import { type ReactNode } from "react";
import { type LucideIcon } from "lucide-react";
import type { ActionsSpec } from "../../lib/actions";
import type { DomProps } from "../../lib/domProps";
declare const widths: {
    sm: number;
    md: number;
    lg: number;
    xl: number;
};
interface SideSheetOptions extends Omit<DomProps<"div">, "onClose"> {
    /** Whether the sheet is shown. It renders nothing when `false`. */
    open: boolean;
    /**
     * Called when the user asks to close: Escape (when this is the top-most
     * overlay), a click on the backdrop or the close button. The sheet doesn't
     * close itself; set `open` to `false` here.
     */
    onOpenChange: (open: boolean) => void;
    /** Omit for a read-only sheet with just the header close button. */
    actions?: Partial<ActionsSpec>;
    /**
     * Heading shown in the header. A string also names the dialog
     * unless you supply an explicit `aria-label`. Rich titles require aria-label.
     */
    title?: ReactNode;
    /** The sheet body, which scrolls when taller than the sheet. */
    children: ReactNode;
    /** Edge the sheet slides in from. Defaults to `right`. */
    side?: "left" | "right";
    size?: keyof typeof widths;
    /** Enable pointer and keyboard resizing at viewport widths of 640px and up. Defaults to `false`. */
    resizable?: boolean;
    /** Show the grip when resizable. Hiding it keeps pointer and keyboard resizing available. */
    showResizeHandle?: boolean;
    /** Fill the viewport below 640px, including when the desktop sheet was resized. */
    fullWidthOnNarrow?: boolean;
    /** Additional utility classes for the sheet panel. */
    className?: string;
}
export type SideSheetProps = SideSheetOptions & ({
    title: string;
    icon: LucideIcon;
} | {
    title: ReactNode;
    "aria-label": string;
    icon: LucideIcon;
} | {
    title?: never;
    "aria-label": string;
    icon?: never;
});
export declare function SideSheet({ open, onOpenChange, actions, title, icon: Icon, children, side, size, resizable, showResizeHandle, fullWidthOnNarrow, "aria-label": ariaLabel, className, ref, id, ...rest }: SideSheetProps): import("react/jsx-runtime").JSX.Element | null;
export {};
