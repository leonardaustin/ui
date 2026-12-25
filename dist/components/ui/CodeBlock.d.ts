import type { DomProps } from "../../lib/domProps";
export interface CodeBlockProps extends Omit<DomProps<"div">, "onCopy"> {
    code: string;
    language?: string;
    copyLabel?: string;
    onCopy?: (ok: boolean) => void;
    wrap?: boolean;
    /** Number logical lines, excluding the gutter from copied text. */
    lineNumbers?: boolean;
    /** CSS height limit for the scrollable pane. Defaults to 20rem. */
    maxHeight?: string;
    /** Accessible name for the scrollable pane. */
    label: string;
}
export declare function CodeBlock({ code, language, copyLabel, onCopy, wrap, lineNumbers, maxHeight, label, className, ...rest }: CodeBlockProps): import("react/jsx-runtime").JSX.Element;
