import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import type { DomProps } from "../../lib/domProps";
interface MetaItem {
    /** A Lucide icon component rendered at 12px. */
    icon: LucideIcon;
    /** The metadata text displayed next to the icon. */
    text: string;
    /** Optional href — renders the item as a link instead of a span. */
    href?: string;
}
export interface ProfileHeaderProps extends DomProps<"div"> {
    /** User display name. Follows the parent heading level outside summaries. */
    name: string;
    /** Show a summary without a page heading, with the badge at the end. */
    compact?: boolean;
    /** Secondary text below the name (e.g. job title). */
    description?: string;
    /** Optional badge rendered inline with the name (e.g. role badge). */
    badge?: ReactNode;
    /**
     * Metadata items displayed below the description.
     * Each item has an icon + text pair. Items with `href` render as links.
     */
    meta?: MetaItem[];
    /** Action button(s) displayed on the right side of the header. */
    action?: ReactNode;
    /** Additional utility classes for the root container. */
    className?: string;
}
export declare function ProfileHeader({ name, compact, description, badge, meta, action, className, ref, ...rest }: ProfileHeaderProps): import("react/jsx-runtime").JSX.Element;
export {};
