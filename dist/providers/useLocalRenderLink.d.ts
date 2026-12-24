import { type ComponentPropsWithRef } from "react";
import type { ActionLinkProps } from "../components/ui/ActionLink";
export declare function hasNativeTarget({ download, target, }: ComponentPropsWithRef<"a">): boolean | undefined;
export declare function isLocalHref(href: string): boolean;
/** Only local navigation uses the supplied router. Inherited renderers are already filtered. */
export declare function useLocalRenderLink(renderLink: ActionLinkProps["renderLink"]): ((props: import("react").ClassAttributes<HTMLAnchorElement> & import("react").AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string;
}) => import("react").ReactNode) | undefined;
