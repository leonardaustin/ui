import { type ReactElement, type ReactNode } from "react";
import type { DomProps } from "../../lib/domProps";
import type { Button, ButtonProps } from "./Button";
type Row = ReactElement<ListItemProps, typeof ListItem>;
export type ListProps = DomProps<"ul"> & {
    children: Row | Row[];
};
export declare function List({ className, ...props }: ListProps): import("react/jsx-runtime").JSX.Element;
type Action = ReactElement<ButtonProps, typeof Button>;
export type ListItemProps = DomProps<"li"> & {
    title: string;
    /** Non-interactive content before the title, such as a status badge. */
    leading?: ReactNode;
    /** Details below the title. Keep them non-interactive on a pressable row. */
    meta?: ReactNode;
    /** A short value, badge or key combination beside the title. Keep it non-interactive on a pressable row. */
    trailing?: ReactNode;
    /** Buttons at the end of the row, which stay separate on a pressable row. */
    actions?: Action | Action[];
    href?: string;
    /**
     * Make the whole row a button. It covers `leading`, `meta` and `trailing`, so
     * put controls in `actions`. `href` takes precedence.
     */
    onRowClick?: () => void;
    /**
     * A control that edits the title in place, such as a `TextInput` with an
     * `aria-label`. While set it replaces the title and the row's link or button,
     * and `actions` are left out. Removing it while it has focus moves focus to
     * the row's link or button, or else its first action.
     */
    editor?: ReactNode;
    /** Mark the current row. On a button row, false announces it as unselected. */
    selected?: boolean;
};
export declare function ListItem({ title, leading, meta, trailing, actions, href, onRowClick, editor, selected, className, ...props }: ListItemProps): import("react/jsx-runtime").JSX.Element;
type ProseItem = string | {
    label: string;
    items: readonly ProseItem[];
};
export type ProseListProps<E extends "ul" | "ol" = "ul"> = DomProps<E> & {
    /** Use ol for steps that must be read in order. */
    as?: E;
    items: readonly ProseItem[];
};
export declare function ProseList<E extends "ul" | "ol" = "ul">({ as, items, className, ...props }: ProseListProps<E>): import("react").DetailedReactHTMLElement<Omit<ProseListProps<E>, "className" | "as" | "items"> & {
    className: string;
}, HTMLUListElement>;
export {};
