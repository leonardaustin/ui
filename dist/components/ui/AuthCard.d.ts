import { type ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import type { DomProps } from "../../lib/domProps";
export type AuthCardProps = DomProps<"div"> & {
    icon: LucideIcon;
    logo?: ReactNode;
    /** Heading shown at the top of the card. */
    title: string;
    /** Secondary line shown below the title. */
    description?: string;
    /** Card body, typically the form. */
    children: ReactNode;
    /** Other ways to sign in, separated from the form by a divider. */
    alternatives?: ReactNode;
    /** Centred text below the body, e.g. a link to sign up or sign in. */
    footer?: ReactNode;
    /** Additional utility classes for the outer wrapper. */
    className?: string;
};
export declare function AuthCard({ title, description, icon: Icon, logo, children, alternatives, footer, className, ref, ...rest }: AuthCardProps): import("react/jsx-runtime").JSX.Element;
