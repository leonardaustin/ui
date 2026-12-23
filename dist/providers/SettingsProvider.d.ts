import { type ReactNode } from "react";
import type { ThemeCustomization } from "../config/theme";
import { type CustomAccent } from "./accentColors";
import { type AccentColor, type ColorMode, type StudioAccent } from "./SettingsContext";
import type { DarkTheme, LightTheme, Theme } from "./ThemeContext";
interface StoredSettings {
    studioAccent: StudioAccent;
    accentColor?: AccentColor;
    sidebarCollapsed: boolean;
    sidebarWidth: number;
    reducedMotion: boolean;
    colorMode: ColorMode;
    preferredDarkTheme: DarkTheme;
    preferredLightTheme: LightTheme;
    themeOverrides: Partial<Record<Theme, ThemeCustomization>>;
}
export interface SettingsProviderProps {
    children: ReactNode;
    /** localStorage key the settings are saved under. Defaults to `"leonardaustin-ui-settings"`. */
    storageKey?: string;
    /** Defaults used when no stored preference exists. Read once on mount. */
    initialSettings?: Partial<Pick<StoredSettings, "colorMode" | "preferredLightTheme" | "preferredDarkTheme" | "studioAccent" | "accentColor" | "reducedMotion">>;
    /** Force a theme regardless of stored preferences or OS; remove to restore preferences. */
    forcedTheme?: Theme;
    /** Limit appearance to this pair while keeping the Light, Dark and System modes. */
    themePair?: {
        light: LightTheme;
        dark: DarkTheme;
    };
    /**
     * Brand accent as `#rgb` or `#rrggbb` per colour mode. Overrides the preset
     * or Studio Light/Dark accent and derives hover, active and on-accent text
     * colours. A valid brand hides accent controls. Invalid values leave the
     * theme or preset accent in effect. The override is never saved to storage.
     */
    customAccent?: CustomAccent;
}
export declare function SettingsProvider({ children, storageKey, initialSettings, forcedTheme, themePair, customAccent, }: SettingsProviderProps): import("react/jsx-runtime").JSX.Element;
export {};
