import type { ThemeCustomization } from "../config/theme";
import type { FontFamily } from "./SettingsContext";
export declare const FONT_STACKS: Record<FontFamily, string>;
export declare function customizationProperties(c: ThemeCustomization): [string, string][];
