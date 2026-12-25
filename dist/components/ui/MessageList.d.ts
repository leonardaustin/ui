import { type ReactNode } from "react";
import { type LucideIcon } from "lucide-react";
import { type ActionSpec } from "../../lib/actions";
import type { DomProps } from "../../lib/domProps";
import { type DateTimeProps } from "./DateTime";
import { type DropdownItem } from "./DropdownMenu";
import { type EmptyStateSpec } from "./EmptyState";
import { type TablePagination } from "./PaginationBar";
import { type ToolbarSlots } from "./Toolbar";
export type MessageListItem = {
    id: string;
    sender: string;
    subject: string;
    snippet: string;
    date: Pick<DateTimeProps, "value" | "showTime" | "locale" | "timeZone" | "now">;
    unread?: boolean;
    current?: boolean;
    count?: number;
    labels?: ReactNode;
    star?: {
        pressed: boolean;
        onClick: () => void;
    };
    actions?: (ActionSpec & {
        icon: LucideIcon;
    })[];
    menu?: DropdownItem[];
} & ({
    href: string;
    onOpen?: never;
} | {
    href?: never;
    onOpen: () => void;
});
export interface MessageListProps extends DomProps<"div"> {
    "aria-label": string;
    items: MessageListItem[];
    toolbar?: ToolbarSlots & {
        primaryAction?: ActionSpec;
    };
    selection?: {
        selected: ReadonlySet<string>;
        onChange: (ids: Set<string>) => void;
        bulkActions: ActionSpec[];
    };
    pagination?: TablePagination;
    empty: EmptyStateSpec;
    emptyFiltered?: EmptyStateSpec;
    state?: {
        status: "loading" | "ready";
    } | {
        status: "error";
        error: string | Error;
        onRetry: () => void;
    };
}
export declare function MessageList({ items, toolbar, selection, pagination, empty, emptyFiltered, state, "aria-label": label, className, ...root }: MessageListProps): import("react/jsx-runtime").JSX.Element;
