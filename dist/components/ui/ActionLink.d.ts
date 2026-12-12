import type { ComponentPropsWithRef, ReactNode } from "react";
import { type ControlSize } from "../../providers/ControlSizeContext";
type AnchorProps = ComponentPropsWithRef<"a"> & {
    href: string;
};
export interface ActionLinkProps extends AnchorProps {
    /** Destination for native navigation, including opening in a new tab. */
    href: string;
    /**
     * Inline text link, bordered secondary action or accent primary action.
     * `secondary` and `primary` match Button and follow the control size.
     */
    appearance?: "inline" | "secondary" | "primary";
    /** Inherit ControlSizeProvider or opt into a minimum 44px hit area. */
    controlSize?: ControlSize;
    /** Render a router anchor, forwarding the supplied attributes, children and ref. */
    renderLink?: (props: AnchorProps) => ReactNode;
}
export declare function ActionLink({ appearance, controlSize, renderLink, className, ...props }: ActionLinkProps): string | number | bigint | boolean | import("react/jsx-runtime").JSX.Element | Iterable<ReactNode> | Promise<string | number | bigint | boolean | import("react").ReactPortal | import("react").ReactElement<unknown, string | import("react").JSXElementConstructor<any>> | Iterable<ReactNode> | null | undefined> | null | undefined;
export {};
