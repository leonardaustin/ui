import type { TableSort } from "../components/tables/ResourceTable";
import { type Codec } from "../lib/urlCodecs";
export interface UrlTableFilter {
    key: string;
    codec?: Codec<unknown>;
    defaultValue?: string;
}
export interface UrlTableOptions<F extends readonly UrlTableFilter[] = readonly UrlTableFilter[]> {
    /** Namespace parameters as prefix.q, prefix.page, etc. */
    prefix?: string;
    pageSize: number;
    sortKeys: readonly string[];
    filters: F;
}
type FilterValue<F> = F extends {
    codec: Codec<infer T>;
} ? T extends string[] ? T : T | "" : string;
export interface UrlTableQuery<F extends readonly UrlTableFilter[] = readonly UrlTableFilter[]> {
    search: string;
    filters: {
        [Item in F[number] as Item["key"]]: FilterValue<Item>;
    };
    sort: TableSort | null;
    page: number;
    pageSize: number;
}
/** Spread the controls into labelled toolbar slots and offset pagination.
 * The caller supplies filter options, total and pageSizeOptions. */
export declare function useUrlTableState<const F extends readonly UrlTableFilter[]>({ prefix, pageSize: defaultSize, sortKeys, filters, }: UrlTableOptions<F>): {
    query: UrlTableQuery<F>;
    toolbar: {
        search: {
            value: string;
            onValueChange: (next: string) => void;
        };
        filters: ({
            multiple: true;
            value: string[];
            onValueChange: (next: string[]) => void;
            defaultValue?: undefined;
        } | {
            defaultValue: string | undefined;
            value: string;
            onValueChange: (next: string) => void;
            multiple?: undefined;
        })[];
    };
    table: {
        sort: TableSort | null;
        onSortChange: (next: TableSort) => void;
        pagination: {
            mode: "offset";
            page: number;
            pageSize: number;
            onPageChange: (next: number) => void;
            onPageSizeChange: (next: number) => void;
        };
    };
    filtered: boolean;
};
export {};
