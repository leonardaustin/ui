import type { ComponentPropsWithRef, ReactNode } from "react";
export interface EmptyStateProps extends Omit<ComponentPropsWithRef<"div">, "title"> {
    /** Icon shown in the tile above the title. Defaults to an inbox icon. */
    icon?: ReactNode;
    /** Title content. */
    title: ReactNode;
    /** Renders the title as a heading at this level. String titles otherwise render as paragraphs. */
    headingLevel?: 1 | 2 | 3 | 4 | 5 | 6;
    /** Supporting content below the title, including multiple paragraphs. */
    description?: ReactNode;
    /** Call-to-action, e.g. a Button, shown below the description. */
    action?: ReactNode;
    /** Additional utility classes for the root element. */
    className?: string;
}
export declare function EmptyState({ icon, title, headingLevel, description, action, className, ref, ...rest }: EmptyStateProps): import("react/jsx-runtime").JSX.Element;
