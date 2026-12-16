import type { ComponentPropsWithRef, ElementType, ReactNode } from "react";
export interface AuthCardProps extends Omit<ComponentPropsWithRef<"div">, "title" | "children"> {
    /** Heading shown at the top of the card. */
    title: string;
    /** Secondary line shown below the title. */
    subtitle?: string;
    /** Icon component rendered in an accent tile above the title. */
    icon?: ElementType;
    /** Custom logo centred above the title. Takes precedence over `icon`. */
    logo?: ReactNode;
    /** Card body, typically the form. */
    children: ReactNode;
    /** Centred text below the body, e.g. a link to sign up or sign in. */
    footer?: ReactNode;
    /** Additional utility classes for the outer wrapper. */
    className?: string;
}
export declare function AuthCard({ title, subtitle, icon: Icon, logo, children, footer, className, ref, ...rest }: AuthCardProps): import("react/jsx-runtime").JSX.Element;
