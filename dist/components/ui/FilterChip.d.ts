import type { DomProps } from "../../lib/domProps";
export interface FilterChipProps extends Omit<DomProps<"button">, "onClick"> {
    label: string;
    onClear: () => void;
    disabled?: boolean;
}
export declare function FilterChip({ label, onClear, disabled, ...props }: FilterChipProps): import("react/jsx-runtime").JSX.Element;
