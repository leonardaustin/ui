export interface ProseHeading {
    id: string;
    text: string;
    nested: boolean;
}
/** Read level two and three Markdown headings outside backtick fences. */
export declare function extractProseHeadings(markdown: string): ProseHeading[];
