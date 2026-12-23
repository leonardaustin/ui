export interface ResendButtonProps {
    label: string;
    cooldownSeconds: number;
    onResend?: () => void;
}
/** Mount after sending. The cooldown starts again on each resend. */
export declare function ResendButton({ label, cooldownSeconds, onResend, }: ResendButtonProps): import("react/jsx-runtime").JSX.Element;
