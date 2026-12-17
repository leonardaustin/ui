import type { LucideIcon } from "lucide-react";
export type ConfirmSpec = {
    title: string;
    label: string;
};
export type UndoSpec = {
    message: string;
    onUndo: () => void;
};
export type SubmitSpec = {
    label: string;
    type: "submit";
    form?: string;
    undo?: never;
};
export type ActionTone<UndoControl = unknown> = {
    tone?: "default";
    confirm?: never;
    undo?: never;
} | {
    tone: "danger";
    confirm: ConfirmSpec;
    undo?: never;
} | ({
    tone: "danger";
    undo: UndoSpec;
    confirm?: never;
} & UndoControl);
export type ActionSpec = {
    label: string;
    icon?: LucideIcon;
    loading?: boolean;
    disabled?: boolean;
} & ({
    onClick: () => void;
} | {
    href: string;
}) & ActionTone<{
    href?: never;
    renderLink?: never;
    type?: never;
}>;
export type ActionsSpec = {
    confirm: ActionSpec | SubmitSpec;
    cancel?: ActionSpec | true;
    secondary?: ActionSpec[];
};
export declare function checkActionLabel(component: string, label: string): void;
export declare function checkTone(component: string, { tone, confirm, undo }: Pick<ActionTone, keyof ActionTone>, destination?: "link" | "submit"): boolean;
