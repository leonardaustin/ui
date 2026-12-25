import { type ReactNode } from "react";
export interface MessageDraft {
    to: string;
    cc: string;
    bcc: string;
    subject: string;
    body: string;
}
export interface MessageComposerProps {
    /** In a Dialog, target this ID from the footer's submit action. */
    id?: string;
    /** Initial fields. Change the component key to start another draft. */
    defaultValue?: Partial<MessageDraft>;
    /** Appended to the editable body after a blank line. */
    quotedText?: string;
    /** Show Cc and Bcc initially, even without prefilled copies. */
    defaultShowCopies?: boolean;
    /** Optional HTML pattern for the required To field. */
    recipientPattern?: string;
    attachments?: ReactNode;
    /** Bring a newly opened inline reply into view. */
    scrollIntoView?: boolean;
    onSend: (draft: MessageDraft) => void;
    onDiscard: () => void;
}
export declare function MessageComposer({ id, defaultValue: initial, quotedText, defaultShowCopies, recipientPattern, attachments, scrollIntoView, onSend, onDiscard, }: MessageComposerProps): import("react/jsx-runtime").JSX.Element;
