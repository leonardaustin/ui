import { type ComponentPropsWithRef, type ReactNode } from "react";
import { type Navigate } from "../components/app-shell/navigation";
import type { ActionLinkProps } from "../components/ui/ActionLink";
export interface LinkProviderProps {
    /** Render a router anchor, forwarding the supplied attributes, handlers, children and ref. */
    renderLink: NonNullable<ActionLinkProps["renderLink"]>;
    children: ReactNode;
}
export interface NavigateLinkProviderProps {
    /** An unmodified left click calls navigate with the original href and { replace: false }. */
    navigate: Navigate;
    /** Return the browser URL including any base path, or null for native navigation. */
    resolveHref?: (href: string) => string | null;
    children: ReactNode;
    renderLink?: never;
}
type ProviderProps = (LinkProviderProps & {
    navigate?: never;
    resolveHref?: never;
}) | NavigateLinkProviderProps;
/** Route same-origin links in the current tab. An explicit component renderer takes precedence. */
export declare function LinkProvider({ renderLink, navigate, resolveHref, children, }: ProviderProps): import("react/jsx-runtime").JSX.Element;
/** Internal anchor shared by link controls and navigation. */
export declare function Anchor({ as: Tag, renderLink, reloadDocument, ...props }: ComponentPropsWithRef<"a"> & {
    as?: "a";
    renderLink?: ActionLinkProps["renderLink"];
    reloadDocument?: boolean;
}): string | number | bigint | boolean | import("react/jsx-runtime").JSX.Element | Iterable<ReactNode> | Promise<string | number | bigint | boolean | import("react").ReactPortal | import("react").ReactElement<unknown, string | import("react").JSXElementConstructor<any>> | Iterable<ReactNode> | null | undefined> | null | undefined;
export {};
