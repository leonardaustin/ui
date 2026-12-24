/**
 * Returns the resolved active theme. Without a <ThemeProvider> ancestor it
 * falls back to the context default ("studioDark") rather than throwing.
 */
export declare function useTheme(): import("..").ThemeContextValue;
