import type { PageProps } from "../components/ui/Page";
export type RegisteredPage = Pick<PageProps, "title" | "crumbs" | "status">;
export declare const AuthLayoutTitle: import("react").Context<string | undefined>;
export declare const CurrentPage: import("react").Context<RegisteredPage | undefined>;
export declare const PageRegistration: import("react").Context<{
    register: (id: string, page: RegisteredPage | undefined | null) => void;
    hasPage: boolean;
    currentPath?: string;
    breadcrumbs: boolean;
} | null>;
export declare function usePageRegistration(page?: RegisteredPage): {
    register: (id: string, page: RegisteredPage | undefined | null) => void;
    hasPage: boolean;
    currentPath?: string;
    breadcrumbs: boolean;
} | null;
