import { type ReactNode } from "react";
import { type LucideIcon } from "lucide-react";
import { type ActionSpec } from "../../lib/actions";
import { type DropdownItem } from "./DropdownMenu";
import type { MessageListItem } from "./MessageList";
export interface MessageThreadProps {
    messages: {
        id: string;
        sender: string;
        avatarSrc?: string;
        date: MessageListItem["date"];
        preview?: string;
        /** Second line under the sender when expanded, such as recipients. */
        subtitle?: string;
        /** Shortcut next to the timestamp while this message is expanded. */
        quickAction?: ActionSpec & {
            icon: LucideIcon;
        };
        meta?: ReactNode;
        body: string;
        attachments?: ReactNode;
        menu?: DropdownItem[];
        star?: MessageListItem["star"];
    }[];
    header?: ReactNode;
    headerActions?: (ActionSpec & {
        icon: LucideIcon;
    })[];
    headerMenu?: DropdownItem[];
    actions?: ActionSpec[];
    composer?: ReactNode;
}
export declare function MessageThread({ messages, header, headerActions, headerMenu, actions, composer, }: MessageThreadProps): import("react/jsx-runtime").JSX.Element;
