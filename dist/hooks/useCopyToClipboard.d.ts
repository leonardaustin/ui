export declare function copyText(value: string): Promise<boolean>;
/** Copy from a menu or action and announce the result through ToastProvider. */
export declare function useCopyToClipboard(): (value: string, label: string) => Promise<void>;
