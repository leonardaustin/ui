import { type FormEventHandler, type ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import type { ActionsSpec } from "../../lib/actions";
import type { DomProps } from "../../lib/domProps";
export interface FormProps extends DomProps<"form"> {
    onSubmit: FormEventHandler<HTMLFormElement>;
    /** Omit when the overlay owns the actions. Target this form's id from its submit button. */
    actions?: ActionsSpec;
    /**
     * Header actions precede the fields and collapse to named icons on phones.
     * Inline puts fields and actions on one row, for short filter forms. Pass
     * the fields directly, without a FormSection. Their hints and errors show
     * above the control.
     */
    actionPlacement?: "header" | "footer" | "inline";
    errorSummary?: string;
    children: ReactNode;
}
export declare function Form({ onSubmit, actions, actionPlacement, errorSummary, children, className, ...props }: FormProps): import("react/jsx-runtime").JSX.Element;
export interface SettingsSectionProps extends DomProps<"section"> {
    title: string;
    /** Use a Card with this icon in place of the plain section header. */
    cardIcon?: LucideIcon;
    description?: string;
    children: ReactNode;
}
export declare function SettingsSection(props: SettingsSectionProps): import("react/jsx-runtime").JSX.Element;
export interface FormSectionProps extends SettingsSectionProps {
    columns: 1 | 2;
    /** Separate the heading from the fields with a rule, as in PageSection. */
    divider?: boolean;
}
export declare function FormSection({ columns, children, ...props }: FormSectionProps): import("react/jsx-runtime").JSX.Element;
