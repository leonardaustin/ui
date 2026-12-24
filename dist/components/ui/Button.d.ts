/**
 * Button — the primary interactive element across the template.
 *
 * Supports six visual variants, four sizes, loading states, and
 * responsive icon+label patterns via the `icon` prop.
 *
 * ## Responsive icon+label pattern
 *
 * Many toolbar buttons show an icon on all screens but only reveal the
 * text label on larger breakpoints. Instead of manually wrapping children
 * in `<span className="hidden sm:inline">`, use the `icon` prop:
 *
 * ```tsx
 * // Icon always visible, label hidden below `sm` (640px)
 * <Button variant="secondary" icon={Trash2} hideLabel>Delete</Button>
 *
 * // Icon always visible, label hidden below `lg` (1024px)
 * <Button variant="secondary" icon={MailOpen} hideLabel="lg">Read</Button>
 *
 * // Icon always visible, label always visible (no hiding)
 * <Button variant="secondary" icon={Plus}>New Item</Button>
 * ```
 *
 * This replaces the old pattern of:
 * ```tsx
 * <Button>
 *   <Trash2 className="h-3.5 w-3.5" />
 *   <span className="hidden sm:inline">Delete</span>
 * </Button>
 * ```
 *
 * When `hideLabel` is set and the label is hidden, the button's horizontal
 * padding automatically shrinks on small screens so it doesn't look
 * unbalanced as an icon-only button.
 *
 * ## Toggle buttons
 *
 * `secondary` and `ghost` toggles use an accent tint and ring. An `icon`
 * toggle uses a neutral hover surface and keeps caller-supplied icon colors.
 */
import { type ReactNode } from "react";
import { type LucideIcon } from "lucide-react";
import { type ActionTone } from "../../lib/actions";
import type { DomProps } from "../../lib/domProps";
import type { ActionLinkProps } from "./ActionLink";
/** Visual treatment for Button. */
export type ButtonVariant = "primary" | "secondary" | "danger" | "ghost" | "icon" | "link";
/** Visual size for Button. */
export type ButtonSize = "xs" | "sm" | "md" | "lg";
type NativeButton = DomProps<"button"> & Pick<React.ButtonHTMLAttributes<HTMLButtonElement>, "form" | "name" | "value" | "type" | "disabled" | "autoFocus">;
type ButtonControlProps = ButtonOptions & ((NativeButton & {
    href?: never;
    renderLink?: never;
} & ActionTone<{
    type?: "button" | "reset";
}>) | (DomProps<"a"> & Pick<ActionLinkProps, "target" | "rel" | "download" | "renderLink"> & ActionTone<never> & {
    href: string;
    disabled?: boolean;
}));
export type ButtonProps = ButtonControlProps & {
    variant: ButtonVariant;
    children: string;
};
interface ButtonOptions {
    /**
     * Visual style. `primary` for the main action, `secondary` for
     * neutral actions, `danger` for destructive ones, `ghost` for low-emphasis
     * inline actions, `icon` for square icon-only buttons, and `link` for
     * unpadded text actions in compact mode. Comfortable mode gives link
     * actions the same minimum 44px hit area as other controls.
     * An explicit variant overrides the default styling for `tone="danger"`.
     * The action still requires confirm or undo.
     */
    variant?: ButtonVariant;
    /** Control height and padding. For `link`, controls text and icon size. Defaults to `sm`. */
    size?: ButtonSize;
    /**
     * Show a spinner and disable the button while an action is in flight.
     * Implies `disabled`.
     */
    loading?: boolean;
    /** Shown instead of the label while `loading`, such as "Archiving…". */
    busyLabel?: string;
    /**
     * Why the button is unavailable. Disables it, keeps it focusable and shows
     * the reason in a tooltip. Leave it out when the button is available.
     */
    disabledReason?: string;
    /** Toggle state, announced via aria-pressed and styled when true. */
    pressed?: boolean;
    /**
     * Optional Lucide icon component rendered before children.
     * Pass the component itself (e.g. `Trash2`), not JSX.
     * The icon is always visible regardless of `hideLabel`.
     */
    icon?: LucideIcon;
    /**
     * When set, hides the label text below the given breakpoint.
     * - `true` or `"sm"` — label hidden below 640px (most common)
     * - `"md"` — label hidden below 768px
     * - `"lg"` — label hidden below 1024px
     *
     * Only meaningful when both `icon` and `children` are provided.
     * On small screens the button renders as icon-only with tighter padding.
     */
    hideLabel?: boolean | "sm" | "md" | "lg";
    /**
     * Let the button grow to fit multi-line content such as list rows or cards.
     * Height becomes automatic with the size's normal height as the minimum,
     * and the label wraps. Add `text-left items-start` via `className` to
     * left-align the content. Ignored by the `icon` and `link` variants.
     */
    multiline?: boolean;
    children?: ReactNode;
}
export declare function Button(props: ButtonProps): import("react/jsx-runtime").JSX.Element;
export declare function ButtonBase({ busy, variant: requested, size, loading, busyLabel, pressed, icon: Icon, hideLabel, multiline, className, children: label, disabled, disabledReason, renderLink, tone, confirm, undo, ...props }: ButtonControlProps & {
    title?: string;
    busy?: boolean;
}): import("react/jsx-runtime").JSX.Element;
export {};
