import { type ReactNode } from "react";
import { type LucideIcon } from "lucide-react";
import type { ActionSpec } from "../../lib/actions";
import type { DomProps } from "../../lib/domProps";
export interface DetailPanelProps extends Omit<DomProps<"section">, "onClose"> {
    /** Content renders only while open. Closing animates the width to zero. */
    open: boolean;
    /** Close request from the button or Escape. Consumers may intercept it. */
    onOpenChange: (open: boolean) => void;
    actions?: ActionSpec[];
    /** Place actions in the header (default) or below the fields in the scrolling body. */
    actionPlacement?: "header" | "footer";
    /** Visible heading and accessible name for the region or narrow TablePage sheet. */
    title: ReactNode;
    icon: LucideIcon;
    children: ReactNode;
    className?: string;
    /** Stick below --detail-panel-top (default 0px), with a viewport-height body. */
    sticky?: boolean;
    /** Allow pointer and keyboard resizing. Default true. */
    resizable?: boolean;
    /** Show the grip when resizable. Hiding it keeps pointer and keyboard resizing available. */
    showResizeHandle?: boolean;
    /** Pixel sizing is used when no fraction props are supplied. Defaults to 360. */
    defaultWidth?: number;
    /** Default 260px. */
    minWidth?: number;
    /** Defaults to 70% in responsive splits, leaving 320px for the list. Otherwise 700px. */
    maxWidth?: number;
    /** Controlled share of the parent's content width (0–1). */
    fraction?: number;
    /** Initial/reset fraction. Default 0.5 in fraction mode. */
    defaultFraction?: number;
    /** Responsive splits use minWidth. Other layouts default to 0.3. */
    minFraction?: number;
    /** Default 0.7, leaving 320px for the list in responsive splits. */
    maxFraction?: number;
    /** Resize request; persistence belongs to the consumer. */
    onFractionChange?: (fraction: number) => void;
    /** Show a 3rem rail while preserving mounted body content. Default false. */
    collapsed?: boolean;
    /** Supplying this renders collapse/expand controls. */
    onCollapsedChange?: (collapsed: boolean) => void;
    railIndicator?: ReactNode;
    /** Position over the right side of a positioned parent, without a backdrop. */
    overlay?: boolean;
    /** Open as a modal sheet below 56rem of available width. Automatic in TablePage. */
    sheetWhenNarrow?: boolean;
    /** Reports whether a responsive panel would open as a sheet, even while closed. */
    onNarrowChange?: (narrow: boolean) => void;
    /** Focus the heading on opening. A modal sheet always takes and restores focus. */
    autoFocus?: boolean;
}
export declare function DetailPanel({ open, onOpenChange, actions, actionPlacement, title, icon: Icon, children, className, sticky, resizable, showResizeHandle, defaultWidth, minWidth, maxWidth, fraction, defaultFraction, minFraction, maxFraction, onFractionChange, collapsed, onCollapsedChange, railIndicator, overlay, sheetWhenNarrow, onNarrowChange, autoFocus, ref, id, ...rest }: DetailPanelProps): import("react/jsx-runtime").JSX.Element;
