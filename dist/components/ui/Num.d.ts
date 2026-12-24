import type { DomProps } from "../../lib/domProps";
export declare const EMPTY_VALUE = "\u2014";
export interface NumProps extends DomProps<"span"> {
    value: number | null | undefined;
    kind?: "number" | "currency" | "percent";
    currency?: string;
    locale?: string;
}
export declare function Num(props: NumProps): import("react/jsx-runtime").JSX.Element;
