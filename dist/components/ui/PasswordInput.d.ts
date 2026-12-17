import type { TextInputProps } from "./TextInput";
export type PasswordInputProps = Omit<TextInputProps, "type" | "icon" | "suggestions">;
export declare function PasswordInput({ label, error, className, id, hint, required, "aria-describedby": ariaDescribedBy, "aria-invalid": ariaInvalid, ref, ...props }: PasswordInputProps): import("react/jsx-runtime").JSX.Element;
