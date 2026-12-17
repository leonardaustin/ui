import { type ReactNode } from "react";
import type { DomProps } from "../../lib/domProps";
export interface PaginationBarProps extends DomProps<"div"> {
    mode?: never;
    pageSizeOptions?: never;
    onPageSizeChange?: never;
    hasNext?: never;
    hasPrev?: never;
    onNext?: never;
    onPrev?: never;
    /** Current page number (1-indexed). */
    page: number;
    /** Number of items per page. */
    pageSize: number;
    /** Total across all pages. Omit or pass null while the count is unknown. */
    total?: number | null;
    /** Replace the default range text with custom content or a total formatter. */
    summary?: ReactNode | ((total: number) => ReactNode);
    /** Show a short total caption after the range or custom summary. */
    showTotal?: boolean;
    /** Show a loading caption, disable navigation, and disable the page-size selector. */
    loading?: boolean;
    /** Called when the user navigates to a different page. */
    onPageChange: (page: number) => void;
}
type PageSizePicker = {
    pageSizeOptions?: never;
    onPageSizeChange?: never;
} | {
    pageSizeOptions: number[];
    pageSize: number;
    /** Update the page size and reset the page or cursor. */
    onPageSizeChange: (size: number) => void;
};
export type TablePagination = (({
    mode: "offset";
    total: number;
} & Pick<PaginationBarProps, "page" | "pageSize" | "onPageChange">) | {
    mode: "cursor";
    hasNext: boolean;
    hasPrev: boolean;
    onNext: () => void;
    onPrev: () => void;
}) & PageSizePicker;
export declare function PaginationBar(props: PaginationBarProps | (TablePagination & {
    loading?: boolean;
    announceLoading?: boolean;
    summary?: never;
})): import("react/jsx-runtime").JSX.Element;
export {};
