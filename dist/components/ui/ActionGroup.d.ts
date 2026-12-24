import type { ButtonVariant } from "./Button";
export declare const ActionLinkContext: import("react").Context<((props: import("react").ClassAttributes<HTMLAnchorElement> & import("react").AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string;
}) => import("react").ReactNode) | undefined>;
export declare const ActionGroupContext: import("react").Context<ButtonVariant | null>;
export declare function useActionGroup(): ButtonVariant | null;
export declare const DialogBodyContext: import("react").Context<boolean>;
export declare const PrimaryActions: import("react").Context<Set<string> | null>;
export declare const dangerLink: unique symbol;
