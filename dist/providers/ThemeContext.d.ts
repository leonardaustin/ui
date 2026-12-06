export type DarkTheme = "dark" | "monokai" | "solarized" | "cyberBrutalDark" | "glassDark" | "studioDark";
export type LightTheme = "light" | "lightInverted" | "cyberBrutalLight" | "hashiTheme" | "glassLight" | "studioLight";
export type Theme = DarkTheme | LightTheme;
export interface ThemeContextValue {
    theme: Theme;
}
export declare const ThemeContext: import("react").Context<ThemeContextValue>;
