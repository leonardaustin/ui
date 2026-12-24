import type { TableSort } from "../components/tables/ResourceTable";
export interface Codec<T> {
    /** Return undefined for an invalid parameter. */
    parse(raw: string): T | undefined;
    format(value: T): string;
}
export declare const string: Codec<string>;
export declare const number: Codec<number>;
export declare const boolean: Codec<boolean>;
export declare function oneOf<const T extends string>(values: readonly T[]): Codec<T>;
export declare const list: Codec<string[]>;
export declare const date: Codec<Date>;
export declare function sort(sortKeys: readonly string[]): Codec<TableSort | null>;
export declare const urlCodecs: {
    string: Codec<string>;
    number: Codec<number>;
    boolean: Codec<boolean>;
    oneOf: typeof oneOf;
    list: Codec<string[]>;
    date: Codec<Date>;
    sort: typeof sort;
};
export declare function decode<T>(raw: string | null, codec: Codec<T>, fallback: T): T;
export declare function encode<T>(value: T, codec: Codec<T>, fallback: T): string | null;
export declare function patchSearch(search: string, patch: Record<string, string | null>): string;
