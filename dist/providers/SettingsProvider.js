import { clamp as e } from "../lib/math.js";
import { SettingsContext as t } from "./SettingsContext.js";
import { isLightTheme as n, themeDefaults as r } from "../config/theme.js";
import { VALID_ACCENTS as i, applyAccentColors as a, customAccentPalette as o, isStudio as s, studioColor as c, usesThemeAccent as l } from "./accentColors.js";
import { useCallback as u, useEffect as d, useMemo as f, useState as p } from "react";
import { jsx as m } from "react/jsx-runtime";
//#region src/providers/SettingsProvider.tsx
var h = {
	"archivo-expanded": "\"Archivo\", \"Arial Black\", \"Avenir Next Condensed\", \"HelveticaNeue-CondensedBold\", system-ui, sans-serif",
	inter: "\"Inter\", system-ui, -apple-system, BlinkMacSystemFont, sans-serif",
	"jetbrains-mono": "\"JetBrains Mono\", Menlo, Monaco, Consolas, monospace",
	"pt-serif": "\"PT Serif\", Georgia, ui-serif, Cambria, \"Times New Roman\", Times, serif",
	arial: "Arial, \"Helvetica Neue\", Helvetica, sans-serif",
	native: "-apple-system, BlinkMacSystemFont, \"SF Pro Text\", system-ui, sans-serif",
	"system-mono": "\"SF Mono\", ui-monospace, Menlo, monospace",
	system: "system-ui, -apple-system, BlinkMacSystemFont, sans-serif"
}, g = "leonardaustin-ui-settings", _ = new Set(Object.keys(r)), v = new Set(Object.keys(h)), y = new Set([
	"light",
	"dark",
	"system"
]);
function b(t, n, r, i) {
	return typeof t != "number" || !isFinite(t) ? i : e(t, n, r);
}
function x(e) {
	let t = {};
	c(e.studioAccent) && (t.studioAccent = e.studioAccent), i.has(e.accentColor) && (t.accentColor = e.accentColor), y.has(e.colorMode) && (t.colorMode = e.colorMode), _.has(e.preferredDarkTheme) && !n(e.preferredDarkTheme) && (t.preferredDarkTheme = e.preferredDarkTheme), _.has(e.preferredLightTheme) && n(e.preferredLightTheme) && (t.preferredLightTheme = e.preferredLightTheme), typeof e.sidebarCollapsed == "boolean" && (t.sidebarCollapsed = e.sidebarCollapsed), typeof e.reducedMotion == "boolean" && (t.reducedMotion = e.reducedMotion);
	let a = e.sidebarWidth;
	if (typeof a == "number" && (t.sidebarWidth = b(a, 140, 400, S.sidebarWidth)), e.themeOverrides && typeof e.themeOverrides == "object") {
		let n = {};
		for (let [t, i] of Object.entries(e.themeOverrides)) {
			if (!_.has(t) || !i || typeof i != "object") continue;
			let e = i, a = r[t];
			n[t] = {
				uiFont: v.has(e.uiFont) ? e.uiFont : a.uiFont,
				headingFont: v.has(e.headingFont) ? e.headingFont : a.headingFont,
				proseFont: v.has(e.proseFont) ? e.proseFont : a.proseFont,
				controlFont: v.has(e.controlFont) ? e.controlFont : a.controlFont,
				labelFont: v.has(e.labelFont) ? e.labelFont : a.labelFont,
				navigationFont: v.has(e.navigationFont) ? e.navigationFont : a.navigationFont,
				dataFont: v.has(e.dataFont) ? e.dataFont : a.dataFont,
				codeFont: v.has(e.codeFont) ? e.codeFont : a.codeFont,
				fontSize: b(e.fontSize, 11, 18, a.fontSize),
				borderRadius: b(e.borderRadius, 0, 16, a.borderRadius),
				borderWidth: b(e.borderWidth, 1, 3, a.borderWidth),
				tracking: b(e.tracking, 0, .3, a.tracking),
				lineHeight: b(e.lineHeight, 1.2, 2, a.lineHeight),
				density: b(e.density, .18, .32, a.density)
			};
		}
		t.themeOverrides = n;
	}
	return t;
}
var S = {
	studioAccent: "blue",
	accentColor: "purple",
	sidebarCollapsed: !1,
	sidebarWidth: 220,
	reducedMotion: !1,
	colorMode: "dark",
	preferredDarkTheme: "dark",
	preferredLightTheme: "light",
	themeOverrides: {}
};
function C(e, t) {
	let n = {
		...S,
		...x(t ?? {})
	};
	if (typeof localStorage > "u") return n;
	try {
		let t = localStorage.getItem(e);
		if (t) return {
			...n,
			...x(JSON.parse(t))
		};
	} catch (e) {
		console.warn("[SettingsProvider] Failed to load settings:", e);
	}
	return n;
}
function w(e, t) {
	let n = r[e] ?? r.dark;
	return t[e] ? {
		...n,
		...t[e]
	} : n;
}
function T(e, t) {
	return e.uiFont === t.uiFont && e.headingFont === t.headingFont && e.proseFont === t.proseFont && e.controlFont === t.controlFont && e.labelFont === t.labelFont && e.navigationFont === t.navigationFont && e.dataFont === t.dataFont && e.codeFont === t.codeFont && e.fontSize === t.fontSize && e.borderRadius === t.borderRadius && e.borderWidth === t.borderWidth && e.tracking === t.tracking && e.lineHeight === t.lineHeight && e.density === t.density;
}
function E({ children: e, storageKey: i = g, initialSettings: _, forcedTheme: v, themePair: y, customAccent: b }) {
	let [x, S] = p(() => C(i, _)), E = f(() => y ? {
		...x,
		preferredLightTheme: y.light,
		preferredDarkTheme: y.dark
	} : x, [x, y]), [D, O] = p(() => typeof window < "u" && window.matchMedia("(prefers-color-scheme: dark)").matches);
	d(() => {
		if (typeof window > "u") return;
		let e = window.matchMedia("(prefers-color-scheme: dark)"), t = (e) => O(e.matches);
		return e.addEventListener("change", t), () => e.removeEventListener("change", t);
	}, []);
	let k = f(() => v || (E.colorMode === "light" ? E.preferredLightTheme : E.colorMode === "dark" || D ? E.preferredDarkTheme : E.preferredLightTheme), [
		v,
		E.colorMode,
		E.preferredDarkTheme,
		E.preferredLightTheme,
		D
	]), [A, j] = p(() => w(k, E.themeOverrides));
	d(() => {
		j(w(k, E.themeOverrides));
	}, [k]);
	let M = u((e) => {
		S((t) => {
			let n = {
				...t,
				...e
			};
			try {
				localStorage.setItem(i, JSON.stringify(n));
			} catch (e) {
				console.warn("[SettingsProvider] Failed to persist settings:", e);
			}
			return n;
		});
	}, [i]), N = b?.light, P = b?.dark, F = !l(k) && !!o(n(k) ? N : P);
	d(() => {
		a(document.documentElement.style, E.accentColor, k, N !== void 0 || P !== void 0 ? {
			light: N ?? "",
			dark: P ?? ""
		} : void 0, E.studioAccent);
	}, [
		E.studioAccent,
		E.accentColor,
		k,
		N,
		P
	]), d(() => {
		document.documentElement.classList.toggle("reduced-motion", E.reducedMotion);
	}, [E.reducedMotion]), d(() => {
		let e = document.documentElement, t = A.borderRadius;
		e.style.fontSize = `${A.fontSize / 13 * 100}%`, e.style.setProperty("--font-ui", h[A.uiFont]), e.style.setProperty("--font-heading", h[A.headingFont]), e.style.setProperty("--font-prose", h[A.proseFont]), e.style.setProperty("--font-control", h[A.controlFont]), e.style.setProperty("--font-label", h[A.labelFont]), e.style.setProperty("--font-navigation", h[A.navigationFont]), e.style.setProperty("--font-data", h[A.dataFont]), e.style.setProperty("--font-code", h[A.codeFont]), e.style.setProperty("--ui-radius", t === 0 ? "0" : `${Math.round(t * 2 / 3)}px`), e.style.setProperty("--ui-radius-md", t === 0 ? "0" : `${t}px`), e.style.setProperty("--ui-radius-lg", t === 0 ? "0" : `${Math.round(t * 4 / 3)}px`), e.style.setProperty("--ui-radius-xl", t === 0 ? "0" : `${t * 2}px`), e.style.setProperty("--ui-border-width", `${A.borderWidth}px`), e.style.setProperty("--ui-tracking", `${A.tracking}em`), e.style.setProperty("--ui-line-height", String(A.lineHeight)), e.style.setProperty("--ui-density", `${A.density}rem`);
	}, [A]);
	let I = f(() => w(k, E.themeOverrides), [k, E.themeOverrides]), L = k in E.themeOverrides, R = !T(A, I), z = u(() => {
		M({ themeOverrides: {
			...E.themeOverrides,
			[k]: { ...A }
		} });
	}, [
		M,
		E.themeOverrides,
		k,
		A
	]), B = u(() => {
		let e = { ...E.themeOverrides };
		delete e[k], M({ themeOverrides: e }), j(r[k] ?? r.dark);
	}, [
		M,
		E.themeOverrides,
		k
	]), V = f(() => ({
		fixedThemePair: !!y,
		fontSize: A.fontSize,
		setFontSize: (e) => j((t) => ({
			...t,
			fontSize: e
		})),
		fixedAccent: F,
		studioAccent: s(k) ? {
			value: E.studioAccent,
			color: c(E.studioAccent, k),
			setValue: (e) => M({ studioAccent: c(e) ? e : "blue" })
		} : void 0,
		accentColor: E.accentColor,
		setAccentColor: (e) => M({ accentColor: e }),
		sidebarCollapsed: E.sidebarCollapsed,
		setSidebarCollapsed: (e) => M({ sidebarCollapsed: e }),
		sidebarWidth: E.sidebarWidth,
		setSidebarWidth: (e) => M({ sidebarWidth: e }),
		reducedMotion: E.reducedMotion,
		setReducedMotion: (e) => M({ reducedMotion: e }),
		colorMode: E.colorMode,
		setColorMode: (e) => M({ colorMode: e }),
		preferredDarkTheme: E.preferredDarkTheme,
		setPreferredDarkTheme: (e) => M({ preferredDarkTheme: e }),
		preferredLightTheme: E.preferredLightTheme,
		setPreferredLightTheme: (e) => M({ preferredLightTheme: e }),
		resolvedTheme: k,
		uiFont: A.uiFont,
		headingFont: A.headingFont,
		proseFont: A.proseFont,
		controlFont: A.controlFont,
		labelFont: A.labelFont,
		navigationFont: A.navigationFont,
		dataFont: A.dataFont,
		codeFont: A.codeFont,
		borderRadius: A.borderRadius,
		borderWidth: A.borderWidth,
		tracking: A.tracking,
		lineHeight: A.lineHeight,
		density: A.density,
		setUiFont: (e) => j((t) => ({
			...t,
			uiFont: e
		})),
		setHeadingFont: (e) => j((t) => ({
			...t,
			headingFont: e
		})),
		setProseFont: (e) => j((t) => ({
			...t,
			proseFont: e
		})),
		setControlFont: (e) => j((t) => ({
			...t,
			controlFont: e
		})),
		setLabelFont: (e) => j((t) => ({
			...t,
			labelFont: e
		})),
		setNavigationFont: (e) => j((t) => ({
			...t,
			navigationFont: e
		})),
		setDataFont: (e) => j((t) => ({
			...t,
			dataFont: e
		})),
		setCodeFont: (e) => j((t) => ({
			...t,
			codeFont: e
		})),
		setBorderRadius: (e) => j((t) => ({
			...t,
			borderRadius: e
		})),
		setBorderWidth: (e) => j((t) => ({
			...t,
			borderWidth: e
		})),
		setTracking: (e) => j((t) => ({
			...t,
			tracking: e
		})),
		setLineHeight: (e) => j((t) => ({
			...t,
			lineHeight: e
		})),
		setDensity: (e) => j((t) => ({
			...t,
			density: e
		})),
		saveThemeCustomization: z,
		resetThemeCustomization: B,
		hasThemeOverrides: L,
		isCustomized: R
	}), [
		F,
		E,
		y,
		M,
		A,
		k,
		z,
		B,
		L,
		R
	]);
	return /* @__PURE__ */ m(t.Provider, {
		value: V,
		children: e
	});
}
//#endregion
export { E as SettingsProvider };
