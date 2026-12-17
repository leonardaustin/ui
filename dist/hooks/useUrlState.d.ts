import { type Codec } from "../lib/urlCodecs";
export type UrlHistory = "push" | "replace" | "typing";
export type UrlPatch = Record<string, string | null>;
export type UrlStateOptions<T> = {
    defaultValue: NoInfer<T>;
    history?: UrlHistory;
} & ([T] extends [string] ? {
    codec?: Codec<T>;
} : {
    codec: Codec<T>;
});
export declare function useUrlPatch(): readonly [URLSearchParams, (changes: UrlPatch, { history }?: {
    history?: UrlHistory;
}) => void];
export declare function useUrlParams(): [
    URLSearchParams,
    (patch: UrlPatch, opts?: {
        history?: "push" | "replace";
    }) => void
];
export declare function useUrlState<T>(key: string, options: UrlStateOptions<T>): [T, (next: T) => void];
export declare function useUrlState(key: string, options: UrlStateOptions<string>): [string, (next: string) => void];
