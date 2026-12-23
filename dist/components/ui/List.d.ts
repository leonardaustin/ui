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
    meta?: ReactNode;
    /** A short value, badge or key combination beside the title. */
    trailing?: ReactNode;
    actions?: Action | Action[];
    href?: string;
    selected?: boolean;
};
export declare function ListItem({ title, meta, trailing, actions, href, selected, className, ...props }: ListItemProps): import("react/jsx-runtime").JSX.Element;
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
