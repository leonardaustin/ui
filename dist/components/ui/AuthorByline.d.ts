/**
 * AuthorByline — avatar + author name + metadata (date, read time, etc.).
 *
 * A compact author attribution row used in blog posts and content pages.
 * Displays the author's avatar alongside their name and an optional
 * secondary line of metadata (typically a date and read time).
 *
 * Two sizes are available:
 * - `"sm"` (default) — 10px text, used in blog cards and compact contexts
 * - `"md"` — 12px name / 10px meta, used in article pages and content sections
 *
 * @example Blog card (compact)
 * ```tsx
 * <AuthorByline
 *   name="Alex Chen"
 *   meta="Apr 5, 2026 · 4 min read"
 * />
 * ```
 *
 * @example Article page (larger)
 * ```tsx
 * <AuthorByline
 *   size="md"
 *   name="Alex Chen"
 *   meta="Apr 5, 2026 · 4 min read"
 *   nameAppend={
 *     <span className="text-text-tertiary font-normal"> · Senior Engineer</span>
 *   }
 * />
 * ```
 */
import type { ReactNode } from "react";
import type { DomProps } from "../../lib/domProps";
export type AuthorBylineSize = "sm" | "md";
export interface AuthorBylineProps extends DomProps<"div"> {
    /** Author display name. */
    name: string;
    /**
     * Secondary inline metadata displayed below the name.
     * Typically "Apr 5, 2026 · 4 min read".
     */
    meta?: ReactNode;
    /**
     * Optional content appended after the name on the same line.
     * Useful for displaying a role or badge inline with the name.
     */
    nameAppend?: ReactNode;
    /**
     * Text size variant.
     * - "sm" (default): text-2xs for both name and meta — used in cards
     * - "md": text-xs name / text-2xs meta — used in article and content pages
     */
    size?: AuthorBylineSize;
    /** Additional utility classes for the root container. */
    className?: string;
}
export declare function AuthorByline({ name, meta, nameAppend, size, className, ref, ...rest }: AuthorBylineProps): import("react/jsx-runtime").JSX.Element;
