import { type ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import { type CoverPreset } from "../../lib/cover";
import type { DomProps } from "../../lib/domProps";
import type { ActionLinkProps } from "./ActionLink";
export type TileGroupProps = DomProps<"ul"> & {
    layout: "cards" | "list" | "moodboard" | "compact";
    children: ReactNode;
};
export declare function TileGroup({ layout, children, className, ...props }: TileGroupProps): import("react/jsx-runtime").JSX.Element;
export type TileProps = {
    title: string;
    icon: LucideIcon;
    /** Move the icon above the title, opposite any supporting media. */
    iconPosition?: "inline" | "top";
    description?: string;
    /** Decorative gradient above the title or beside it in a list. */
    cover?: CoverPreset;
    /** Non-interactive supporting content below the description. */
    footer?: ReactNode;
    /** Full-bleed, inert preview above the title. Clipped to --tile-preview-height (7rem by default). */
    preview?: ReactNode;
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
export declare function Tile({ title, icon: Icon, iconPosition, description, cover, footer, preview, media, selected, className, ...root }: TileProps): import("react/jsx-runtime").JSX.Element;
