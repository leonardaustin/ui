export type DarkTheme = "monokai" | "cyberBrutalDark" | "glassDark" | "studioDark" | "publicServiceDark";
export type LightTheme = "cyberBrutalLight" | "glassLight" | "studioLight" | "publicServiceLight";
export type Theme = DarkTheme | LightTheme;
export interface ThemeContextValue {
    theme: Theme;
}
export declare const ThemeContext: import("react").Context<ThemeContextValue>;
