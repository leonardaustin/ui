import type { TextInputProps } from "./TextInput";
export type PasswordInputProps = Omit<TextInputProps, "type" | "suggestions"> & ({
    showRequirements?: false;
} | {
    showRequirements: true;
    value: string;
});
export declare function PasswordInput({ showRequirements, label, error, icon, className, id, hint, hintPlacement, required, "aria-describedby": ariaDescribedBy, "aria-invalid": ariaInvalid, ref, ...props }: PasswordInputProps): import("react/jsx-runtime").JSX.Element;
