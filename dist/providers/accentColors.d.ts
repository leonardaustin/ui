import type { AccentColor, StudioAccent } from "./SettingsContext";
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
export declare function usesThemeAccent(theme?: Theme): theme is "publicServiceDark" | "publicServiceLight";
export declare function isStudio(theme?: Theme): theme is "studioDark" | "studioLight";
export declare function studioColor(value: unknown, theme?: Theme): string | undefined;
/** A brand accent as a `#rgb` or `#rrggbb` hex string per colour mode. */
export interface CustomAccent {
    light: string;
    dark: string;
}
/** Derive a preset-shaped palette from a hex colour, or null when it is not valid hex. */
export declare function customAccentPalette(value: unknown): AccentPalette | null;
export declare function applyAccentColors(style: CSSStyleDeclaration, accent: AccentColor | undefined, theme?: Theme, custom?: CustomAccent, studioAccent?: StudioAccent): void;
export {};
