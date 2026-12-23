import { type Tone } from "../../lib/tones";
export interface KanbanItem {
    id: string;
    title: string;
    labels?: readonly string[];
    assignee?: string;
    priority?: {
        label: string;
        tone: Tone;
    };
    dueDate?: string | null;
}
export interface KanbanColumn<Id extends string = string> {
    id: Id;
    title: string;
    /** Show a warning when the visible count reaches this limit. */
    wipLimit?: number;
    items: readonly KanbanItem[];
}
export interface KanbanBoardProps<Id extends string = string> {
    "aria-label": string;
    columns: readonly KanbanColumn<Id>[];
    selectedId?: string;
    onSelect: (itemId: string) => void;
    onAdd?: (columnId: Id) => void;
    /** Enables dragging. Also offer a keyboard and touch move action in the item details. */
    onMove?: (itemId: string, columnId: Id) => void;
}
export declare function KanbanBoard<Id extends string>({ "aria-label": label, columns, selectedId, onSelect, onAdd, onMove, }: KanbanBoardProps<Id>): import("react/jsx-runtime").JSX.Element;
