import type { ComponentPropsWithRef, ReactNode } from "react";
export interface PaginationProps extends Omit<ComponentPropsWithRef<"div">, "children"> {
    /** Current page, 1-based. */
    page: number;
    /** Total pages. With no caption or loading state, hides when this is 1 or less. */
    totalPages: number;
    /** Called with the new page number when a page button or the previous/next arrow is clicked. */
    onPageChange: (page: number) => void;
    /** Disable navigation while the next page is loading. */
    loading?: boolean;
    /** Keep arrows visible past the last page and focusable during a refetch. */
    keepNavigation?: boolean;
    /** Optional item total, displayed as “N in total”. */
    total?: number;
    /**
     * Replace the total caption with content or a formatter (which gets
     * `total`, possibly undefined). `null` hides the caption.
     */
    summary?: ReactNode | ((total: number | undefined) => ReactNode);
}
export declare function Pagination({ page, totalPages, onPageChange, loading, keepNavigation, total, summary, className, ref, ...rest }: PaginationProps): import("react/jsx-runtime").JSX.Element;
