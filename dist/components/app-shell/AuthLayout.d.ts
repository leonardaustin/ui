import { type ComponentPropsWithRef, type ReactNode } from "react";
export interface AuthLayoutProps extends Omit<ComponentPropsWithRef<"div">, "children"> {
    /** Document title. Defaults to the heading of a standalone AuthCard. */
    title?: string;
    /** Content centered on the page, typically an auth card. */
    children?: ReactNode;
    /** Extra classes for the full-page wrapper. */
    className?: string;
}
export declare function AuthLayout({ title, children, className, ref, ...rest }: AuthLayoutProps): import("react/jsx-runtime").JSX.Element;
