import type { AccentColor } from "./SettingsContext";
import type { Theme } from "./ThemeContext";
export declare const VALID_ACCENTS: Set<string>;
export declare function usesThemeAccent(theme?: Theme): theme is "studioDark" | "publicServiceDark" | "studioLight" | "publicServiceLight";
export declare function applyAccentColors(style: CSSStyleDeclaration, accent: AccentColor, theme?: Theme): void;
