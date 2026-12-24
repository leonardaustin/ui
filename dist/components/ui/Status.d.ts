import type { DomProps } from "../../lib/domProps";
import type { StatusMap } from "../../lib/tones";
export type StatusProps<M extends StatusMap> = Omit<DomProps<"span">, "onClick"> & {
    of: M;
    value: keyof M & string;
    /** Show the badge's leading dot in the status tone. */
    dot?: boolean;
};
export declare function Status<M extends StatusMap>({ of, value, ...props }: StatusProps<M>): import("react/jsx-runtime").JSX.Element | null;
