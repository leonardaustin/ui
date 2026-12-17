import { type FormEventHandler, type ReactNode } from "react";
import type { ActionsSpec } from "../../lib/actions";
import type { DomProps } from "../../lib/domProps";
export interface FormProps extends DomProps<"form"> {
    onSubmit: FormEventHandler<HTMLFormElement>;
    /** Omit when the overlay owns the actions. Target this form's id from its submit button. */
    actions?: ActionsSpec;
    errorSummary?: string;
    children: ReactNode;
}
export declare function Form({ onSubmit, actions, errorSummary, children, className, ...props }: FormProps): import("react/jsx-runtime").JSX.Element;
export interface SettingsSectionProps extends DomProps<"section"> {
    title: string;
    description?: string;
    children: ReactNode;
}
export declare function SettingsSection(props: SettingsSectionProps): import("react/jsx-runtime").JSX.Element;
export interface FormSectionProps extends SettingsSectionProps {
    columns: 1 | 2;
}
export declare function FormSection({ columns, children, ...props }: FormSectionProps): import("react/jsx-runtime").JSX.Element;
