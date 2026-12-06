import type { ComponentPropsWithRef, ReactNode } from "react";
type AnchorProps = ComponentPropsWithRef<"a"> & {
    href: string;
};
export interface ActionLinkProps extends AnchorProps {
    /** Destination for native navigation, including opening in a new tab. */
    href: string;
    /** Inline text link or bordered secondary action. */
    appearance?: "inline" | "secondary";
    /** Render a router anchor, forwarding the supplied attributes, children and ref. */
    renderLink?: (props: AnchorProps) => ReactNode;
}
export declare function ActionLink({ appearance, renderLink, className, ...props }: ActionLinkProps): string | number | bigint | boolean | import("react/jsx-runtime").JSX.Element | Iterable<ReactNode> | Promise<string | number | bigint | boolean | import("react").ReactPortal | import("react").ReactElement<unknown, string | import("react").JSXElementConstructor<any>> | Iterable<ReactNode> | null | undefined> | null | undefined;
export {};
