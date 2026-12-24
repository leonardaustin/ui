import { type AnchorHTMLAttributes, type ReactNode, type RefAttributes } from "react";
import { type LucideIcon } from "lucide-react";
import { type ActionTone } from "../../lib/actions";
import type { DomProps } from "../../lib/domProps";
import { type ButtonProps } from "./Button";
interface DropdownItemContent {
    label: string;
    icon?: ReactNode;
    shortcut?: string;
    /** Content shown after the label, such as a count or Badge. */
    badge?: ReactNode;
    /**
     * Shows a check mark. Setting it (true or false) makes the item a
     * `menuitemcheckbox` (or `menuitemradio`, see `type`) with `aria-checked`.
     */
    checked?: boolean;
    /**
     * How a checkable item is announced: `checkbox` (an independent toggle,
     * the default) or `radio` (one choice of several). Only used with
     * `checked`.
     */
    type?: "checkbox" | "radio";
    /**
     * Shown dimmed with `aria-disabled`; skipped by the arrow keys and
     * typeahead, and does nothing when clicked.
     */
    disabled?: boolean;
    /**
     * Why the item is unavailable. Disables it, but the arrow keys and
     * typeahead still reach it, and hover or focus shows the reason in a
     * tooltip. Leave it out when the item is available.
     */
    disabledReason?: string;
    /** Keep the menu open and focused on this item when selected. */
    keepOpen?: boolean;
    divider?: false;
}
export interface DropdownActionItem extends DropdownItemContent, Pick<ActionTone, keyof ActionTone> {
    href?: never;
    onClick: () => void;
}
export interface DropdownLinkItem extends DropdownItemContent {
    href: string;
    target?: AnchorHTMLAttributes<HTMLAnchorElement>["target"];
    rel?: string;
    download?: AnchorHTMLAttributes<HTMLAnchorElement>["download"];
    "aria-current"?: AnchorHTMLAttributes<HTMLAnchorElement>["aria-current"];
    onClick?: () => void;
}
type DropdownContentItem = (DropdownActionItem & ActionTone) | DropdownLinkItem;
interface DropdownDivider {
    divider: true;
    /**
     * Non-interactive section label, skipped by arrow keys and typeahead. A
     * heading that opens the menu reads as its title: bold, ruled beneath.
     */
    title?: string;
}
export type DropdownItem = DropdownContentItem | DropdownDivider;
interface DropdownMenuBaseProps extends DomProps<"div"> {
    /** Menu entries: actions, links (`label` + `href`), dividers, and headings. */
    items: DropdownItem[];
    /** Informational content above, and outside, the menu items. */
    header?: ReactNode;
    /** Render a real anchor and forward every supplied prop, including ref. */
    renderLink?: (props: AnchorHTMLAttributes<HTMLAnchorElement> & RefAttributes<HTMLAnchorElement>, item: DropdownLinkItem) => ReactNode;
    /**
     * Which trigger edge the menu lines up with: `right` (the default) keeps
     * right edges together, `left` keeps left edges together. Near a viewport
     * edge the menu shifts to stay on screen, and opens above the trigger when
     * there is no room below.
     */
    align?: "left" | "right";
}
export type DropdownMenuProps = DropdownMenuBaseProps & ({
    /**
     * Element toggling the menu. It receives menu ARIA attributes and
     * an id for the menu label. Plain text gets a focusable wrapper.
     */
    trigger: ReactNode;
    triggerIcon?: never;
    triggerLabel?: never;
    triggerSize?: never;
} | {
    trigger?: never;
    /** Lucide icon rendered in an accessible icon Button. */
    triggerIcon: LucideIcon;
    /** Accessible name for the icon trigger and menu. */
    triggerLabel: string;
    triggerSize?: ButtonProps["size"];
});
/**
 * A menu button: the trigger opens a menu of actions portalled to
 * document.body (or, inside a Dialog, SideSheet or MobileDrawer, into that
 * surface, so it stays within the modal for assistive technology and the
 * focus trap) and kept against the trigger (flipping above it near the
 * bottom of the viewport, following it on scroll and resize).
 *
 * Keyboard: Enter, Space or ArrowDown on the trigger opens on the first item,
 * ArrowUp on the last. In the menu, ArrowUp/ArrowDown move and wrap,
 * Home/End jump, a letter jumps to the next item starting with it, Enter or
 * Space activates. Escape and regular selections close and return focus to
 * the trigger. A `keepOpen` selection stays focused in the open menu.
 * Tab closes and moves on. Disabled items and headings are skipped.
 */
export declare function DropdownMenu({ trigger, triggerIcon, triggerLabel, triggerSize, items, header, renderLink, align, ref, id, className, onKeyDown, onFocus, onBlur, ...rest }: DropdownMenuProps): import("react/jsx-runtime").JSX.Element;
export {};
