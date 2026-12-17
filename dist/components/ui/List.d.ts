import type { ReactElement, ReactNode } from "react";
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
    actions?: Action | Action[];
    href?: string;
    selected?: boolean;
};
export declare function ListItem({ title, meta, actions, href, selected, className, ...props }: ListItemProps): import("react/jsx-runtime").JSX.Element;
export type ProseListProps = DomProps<"ul"> & {
    items: readonly string[];
};
export declare function ProseList({ items, className, ...props }: ProseListProps): import("react/jsx-runtime").JSX.Element;
export {};
