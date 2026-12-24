import { themeDefaults as e } from "../config/theme.js";
import { createContext as t } from "react";
//#region src/providers/SettingsContext.ts
var n = t({
	...e.studioDark,
	setFontSize: () => {},
	accentColor: void 0,
	setAccentColor: () => {},
	sidebarCollapsed: !1,
	setSidebarCollapsed: () => {},
	sidebarWidth: 220,
	setSidebarWidth: () => {},
	reducedMotion: !1,
	setReducedMotion: () => {},
	colorMode: "dark",
	setColorMode: () => {},
	preferredDarkTheme: "studioDark",
	setPreferredDarkTheme: () => {},
	preferredLightTheme: "studioLight",
	setPreferredLightTheme: () => {},
	resolvedTheme: "studioDark",
	setUiFont: () => {},
	setHeadingFont: () => {},
	setProseFont: () => {},
	setControlFont: () => {},
	setLabelFont: () => {},
	setNavigationFont: () => {},
	setDataFont: () => {},
	setCodeFont: () => {},
	setBorderRadius: () => {},
	setBorderWidth: () => {},
	setTracking: () => {},
	setLineHeight: () => {},
	setDensity: () => {},
	saveThemeCustomization: () => {},
	resetThemeCustomization: () => {},
	hasThemeOverrides: !1,
	isCustomized: !1
});
//#endregion
export { n as SettingsContext };
