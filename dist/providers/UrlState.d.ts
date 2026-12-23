import { type ReactNode } from "react";
export interface UrlStateAdapter {
    /** Current location.search, including the leading ? when nonempty. */
    search: string;
    setSearch(search: string, opts: {
        replace: boolean;
    }): void;
}
type Adapter = UrlStateAdapter & {
    getSearch(): string;
};
export declare function UrlStateProvider({ children, search, setSearch, }: UrlStateAdapter & {
    children: ReactNode;
}): import("react/jsx-runtime").JSX.Element;
export declare function useUrlAdapter(): Adapter;
export {};
