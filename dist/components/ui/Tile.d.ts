import type { ReactNode } from "react";
import type { DomProps } from "../../lib/domProps";
import type { ActionLinkProps } from "./ActionLink";
export type TileProps = {
    title: string;
    description?: string;
    media?: ReactNode;
    selected?: boolean;
} & ((DomProps<"a"> & {
    href: string;
    renderLink?: ActionLinkProps["renderLink"];
    onClick?: never;
}) | (DomProps<"button"> & {
    onClick: () => void;
    href?: never;
    renderLink?: never;
}));
export declare function Tile({ title, description, media, selected, className, ...root }: TileProps): import("react/jsx-runtime").JSX.Element;
