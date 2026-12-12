export interface CodeBlockProps {
    code: string;
    language?: string;
    copyLabel?: string;
    onCopy?: (ok: boolean) => void;
    wrap?: boolean;
}
export declare function CodeBlock({ code, language, copyLabel, onCopy, wrap, }: CodeBlockProps): import("react/jsx-runtime").JSX.Element;
