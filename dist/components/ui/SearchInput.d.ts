import { type ReactNode } from "react";
import { type LucideIcon } from "lucide-react";
import type { DomProps } from "../../lib/domProps";
interface SearchProps extends DomProps<"input"> {
    disabled?: boolean;
    name?: string;
    required?: boolean;
    autoComplete?: string;
    spellCheck?: boolean;
    /** Current search text (controlled). */
    value?: string;
    /** Initial text when uncontrolled. */
    defaultValue?: string;
    /** Called with the new text on every change. */
    onValueChange?: (value: string) => void;
    /** Placeholder text. Defaults to "Search...". */
    placeholder?: string;
    /** Additional utility classes appended to the wrapper. */
    className?: string;
    /** Leading icon. Defaults to Search. */
    icon?: LucideIcon;
    /** Shows the invalid border and warning icon. */
    invalid?: boolean;
    /** Message shown below the input while invalid. */
    errorMessage?: ReactNode;
}
type SearchName = {
    label: string;
    "aria-label"?: never;
} | {
    "aria-label": string;
    label?: never;
};
export type SearchSpec = Pick<SearchProps, "value" | "defaultValue" | "onValueChange" | "placeholder" | "icon" | "disabled"> & SearchName;
export type SearchInputProps = SearchProps & SearchName;
export declare function SearchInput({ label, value: valueProp, defaultValue, onValueChange, onChange, placeholder, className, icon: Icon, invalid, errorMessage, "aria-invalid": ariaInvalid, "aria-describedby": ariaDescribedBy, ref, ...inputProps }: SearchInputProps): import("react/jsx-runtime").JSX.Element;
export {};
