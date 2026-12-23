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
    icon?: LucideIcon;
    disabled?: boolean;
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
type ActionTarget = {
    label: string;
    icon?: LucideIcon;
    loading?: boolean;
    disabled?: boolean;
} & ({
    onClick: () => void;
} | {
    href: string;
});
export type ActionSpec = ActionTarget & ActionTone<{
    href?: never;
    renderLink?: never;
    type?: never;
}>;
export type ActionsSpec = {
    confirm: ActionSpec | (SubmitSpec & ActionTone<never>);
    cancel?: ActionSpec | true;
    secondary?: ActionSpec[];
};
export type DialogConfirmation = (ActionTarget | SubmitSpec) & {
    tone: "danger";
    confirm?: never;
    undo?: never;
};
export type DialogActionsSpec = Omit<ActionsSpec, "confirm"> & {
    confirm: ActionsSpec["confirm"] | DialogConfirmation;
};
export declare function checkBackLink(href: string | undefined, label: unknown): void;
export declare function checkActionLabel(component: string, label: string): void;
export declare function checkTone(component: string, { tone, confirm, undo }: Pick<ActionTone, keyof ActionTone>, destination?: "link" | "submit"): boolean;
export {};
