import type { ProseHeading } from "../../lib/proseHeadings";
export interface ProseOutlineProps {
    headings: readonly ProseHeading[];
    title?: string;
}
export declare function ProseOutline({ headings, title, }: ProseOutlineProps): import("react/jsx-runtime").JSX.Element | null;
