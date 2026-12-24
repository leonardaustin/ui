import { type ButtonProps } from "./Button";
interface CopyOptions extends Omit<Extract<ButtonProps, {
    href?: never;
}>, "variant" | "href" | "renderLink" | "tone" | "undo" | "confirm" | "children" | "icon" | "hideLabel" | "busyLabel" | "onClick" | "onCopy" | "value"> {
    /** Text to copy or a function evaluated when the button is pressed. */
    value: string | (() => string);
    /** Visible label, or accessible name and tooltip in icon-only mode. */
    label?: string;
    /** Temporary success label. */
    copiedLabel?: string;
    /** Show the icon without visible text. */
    iconOnly?: boolean;
    variant?: ButtonProps["variant"];
    /** Called with true on success or false on failure. */
    onCopy?: (ok: boolean) => void;
}
export type CopyButtonProps = CopyOptions & ({
    iconOnly: true;
    label: string;
} | {
    iconOnly?: false;
});
export declare function CopyButton({ value, label: requestedLabel, copiedLabel, iconOnly, onCopy, variant, ref, ...props }: CopyButtonProps): import("react/jsx-runtime").JSX.Element;
export {};
