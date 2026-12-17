interface PaginationProps {
    page: number;
    totalPages: number;
    onPageChange: (page: number) => void;
    loading?: boolean;
}
export declare function Pagination({ page, totalPages, onPageChange, loading, }: PaginationProps): import("react/jsx-runtime").JSX.Element | null;
export {};
