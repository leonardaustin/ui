/**
 * SettingRow — a label + description + action layout for settings pages.
 *
 * Each row displays a setting name and description on the left, with a
 * control (typically a `<Toggle>`) on the right. Rows are separated by
 * a bottom border for visual grouping.
 *
 * @example With a toggle
 * ```tsx
 * <SettingRow
 *   label="Reduced motion"
 *   description="Disable animations and transitions"
 *   action={<Toggle checked={reducedMotion} onCheckedChange={setReducedMotion} />}
 * />
 * ```
 *
 * @example With any control
 * ```tsx
 * <SettingRow
 *   label="Language"
 *   description="Choose your preferred language"
 *   action={<Select kind="field" name="language" options={langs} value={lang} onValueChange={setLang} />}
 * />
 * ```
 */
import { type ReactNode } from "react";
import type { DomProps } from "../../lib/domProps";
export interface SettingRowProps extends DomProps<"div"> {
    /** The setting name displayed as a small, medium-weight label. */
    label: string;
    /** A brief description shown below the label in a muted style. */
    description?: string;
    /**
     * The control rendered on the right side of the row.
     * Typically a `<Toggle>`, but can be any React node.
     */
    action: ReactNode;
    /** Additional utility classes appended to the root container. */
    className?: string;
}
export declare function SettingRow({ label, description, action, className, ref, ...rest }: SettingRowProps): import("react/jsx-runtime").JSX.Element;
