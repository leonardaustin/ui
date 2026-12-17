import type { ComponentPropsWithRef, JSX } from "react";
export type DomProps<E extends keyof JSX.IntrinsicElements> = Pick<ComponentPropsWithRef<E>, Extract<keyof ComponentPropsWithRef<E>, "id" | "ref" | "role" | "tabIndex" | `aria-${string}` | `on${string}`>> & {
    className?: string;
    [key: `data-${string}`]: string | number | boolean | undefined;
};
