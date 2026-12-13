export type DarkTheme = "dark" | "monokai" | "solarized" | "cyberBrutalDark" | "glassDark" | "studioDark" | "publicServiceDark";
export type LightTheme = "light" | "lightInverted" | "cyberBrutalLight" | "hashiTheme" | "glassLight" | "studioLight" | "publicServiceLight";
export type Theme = DarkTheme | LightTheme;
export interface ThemeContextValue {
    theme: Theme;
}
export declare const ThemeContext: import("react").Context<ThemeContextValue>;
