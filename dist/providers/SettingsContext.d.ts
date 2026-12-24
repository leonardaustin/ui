import type { DarkTheme, LightTheme, Theme } from "./ThemeContext";
export type ColorMode = "light" | "dark" | "system";
export type AccentColor = "purple" | "blue" | "green" | "teal" | "orange" | "red" | "pink" | "indigo";
export type StudioAccent = AccentColor | "mint" | `#${string}`;
export type FontFamily = "archivo-expanded" | "inter" | "jetbrains-mono" | "pt-serif" | "arial" | "native" | "system-mono" | "system";
export interface SettingsContextValue {
    fixedThemePair?: boolean;
    fontSize: number;
    setFontSize: (size: number) => void;
    /** Shared by Studio Light and Dark. Blue restores the theme defaults. */
    studioAccent?: {
        value: StudioAccent;
        color: string;
        setValue: (value: StudioAccent) => void;
    };
    /** A valid app brand overrides the active preference. */
    fixedAccent?: boolean;
    accentColor: AccentColor | undefined;
    setAccentColor: (color: AccentColor | undefined) => void;
    sidebarCollapsed: boolean;
    setSidebarCollapsed: (collapsed: boolean) => void;
    sidebarWidth: number;
    setSidebarWidth: (width: number) => void;
    reducedMotion: boolean;
    setReducedMotion: (reduced: boolean) => void;
    colorMode: ColorMode;
    /** Hide the top bar’s colour-mode toggle. */
    hideColorModeToggle?: boolean;
    setColorMode: (mode: ColorMode) => void;
    preferredDarkTheme: DarkTheme;
    setPreferredDarkTheme: (theme: DarkTheme) => void;
    preferredLightTheme: LightTheme;
    setPreferredLightTheme: (theme: LightTheme) => void;
    resolvedTheme: Theme;
    /** Live customization (applied to CSS immediately, unsaved until saveThemeCustomization) */
    uiFont: FontFamily;
    headingFont: FontFamily;
    proseFont: FontFamily;
    controlFont: FontFamily;
    labelFont: FontFamily;
    navigationFont: FontFamily;
    dataFont: FontFamily;
    codeFont: FontFamily;
    borderRadius: number;
    borderWidth: number;
    tracking: number;
    lineHeight: number;
    density: number;
    setUiFont: (font: FontFamily) => void;
    setHeadingFont: (font: FontFamily) => void;
    setProseFont: (font: FontFamily) => void;
    setControlFont: (font: FontFamily) => void;
    setLabelFont: (font: FontFamily) => void;
    setNavigationFont: (font: FontFamily) => void;
    setDataFont: (font: FontFamily) => void;
    setCodeFont: (font: FontFamily) => void;
    setBorderRadius: (radius: number) => void;
    setBorderWidth: (width: number) => void;
    setTracking: (tracking: number) => void;
    setLineHeight: (lineHeight: number) => void;
    setDensity: (density: number) => void;
    /** Persist current live values as overrides for the active theme */
    saveThemeCustomization: () => void;
    /** Clear overrides for the active theme and revert to defaults */
    resetThemeCustomization: () => void;
    /** Whether the active theme has saved overrides */
    hasThemeOverrides: boolean;
    /** Whether live values differ from the saved/default state */
    isCustomized: boolean;
}
export declare const SettingsContext: import("react").Context<SettingsContextValue>;
