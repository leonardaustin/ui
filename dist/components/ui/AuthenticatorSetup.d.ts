export interface AuthenticatorSetupProps {
    uri: string;
    setupKey: string;
    "aria-label": string;
}
export declare function AuthenticatorSetup({ uri, setupKey, "aria-label": label, }: AuthenticatorSetupProps): import("react/jsx-runtime").JSX.Element;
export interface RecoveryCodesProps {
    codes: readonly string[];
}
export declare function RecoveryCodes({ codes }: RecoveryCodesProps): import("react/jsx-runtime").JSX.Element;
