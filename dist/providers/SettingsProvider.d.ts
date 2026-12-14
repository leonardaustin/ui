import { type ReactNode } from "react";
import type { ThemeCustomization } from "../config/theme";
import { type CustomAccent } from "./accentColors";
import { type AccentColor, type ColorMode } from "./SettingsContext";
import type { DarkTheme, LightTheme, Theme } from "./ThemeContext";
interface StoredSettings {
    accentColor: AccentColor;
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
    initialSettings?: Partial<Pick<StoredSettings, "colorMode" | "preferredLightTheme" | "preferredDarkTheme" | "accentColor" | "reducedMotion">>;
    /** Force a theme regardless of stored preferences or OS; remove to restore preferences. */
    forcedTheme?: Theme;
    /** Limit appearance to this pair while keeping the Light, Dark and System modes. */
    themePair?: {
        light: LightTheme;
        dark: DarkTheme;
    };
    /**
     * Brand accent as `#rgb` or `#rrggbb` hex per colour mode. Overrides the
     * preset accent, derives hover, active and on-accent text colours, and is
     * never saved to storage. Invalid values fall back to the preset accent.
     */
    customAccent?: CustomAccent;
}
export declare function SettingsProvider({ children, storageKey, initialSettings, forcedTheme, themePair, customAccent, }: SettingsProviderProps): import("react/jsx-runtime").JSX.Element;
export {};
