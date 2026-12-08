import type { AccentColor } from "./SettingsContext";
import type { Theme } from "./ThemeContext";
interface AccentPalette {
    onAccent: string;
    base: string;
    hover: string;
    active: string;
    muted: string;
    subtle: string;
}
export declare const VALID_ACCENTS: Set<string>;
export declare function usesThemeAccent(theme?: Theme): theme is "studioDark" | "publicServiceDark" | "studioLight" | "publicServiceLight";
/** A brand accent as a `#rgb` or `#rrggbb` hex string per colour mode. */
export interface CustomAccent {
    light: string;
    dark: string;
}
/** Derive a preset-shaped palette from a hex colour, or null when it is not valid hex. */
export declare function customAccentPalette(value: unknown): AccentPalette | null;
export declare function applyAccentColors(style: CSSStyleDeclaration, accent: AccentColor, theme?: Theme, custom?: CustomAccent): void;
export {};
