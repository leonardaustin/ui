import { clamp as e } from "../lib/math.js";
import { isLightTheme as t, themeDefaults as n } from "../config/theme.js";
import { SettingsContext as r } from "./SettingsContext.js";
import { VALID_ACCENTS as i, applyAccentColors as a } from "./accentColors.js";
import { useCallback as o, useEffect as s, useMemo as c, useState as l } from "react";
import { jsx as u } from "react/jsx-runtime";
//#region src/providers/SettingsProvider.tsx
var d = {
	"archivo-expanded": "\"Archivo\", \"Arial Black\", \"Avenir Next Condensed\", \"HelveticaNeue-CondensedBold\", system-ui, sans-serif",
	inter: "\"Inter\", system-ui, -apple-system, BlinkMacSystemFont, sans-serif",
	"jetbrains-mono": "\"JetBrains Mono\", Menlo, Monaco, Consolas, monospace",
	"pt-serif": "\"PT Serif\", Georgia, ui-serif, Cambria, \"Times New Roman\", Times, serif",
	arial: "Arial, \"Helvetica Neue\", Helvetica, sans-serif",
	native: "-apple-system, BlinkMacSystemFont, \"SF Pro Text\", system-ui, sans-serif",
	"system-mono": "\"SF Mono\", ui-monospace, Menlo, monospace",
	system: "system-ui, -apple-system, BlinkMacSystemFont, sans-serif"
}, f = "leonardaustin-ui-settings", p = new Set(Object.keys(n)), m = new Set(Object.keys(d)), h = new Set([
	"light",
	"dark",
	"system"
]);
function g(t, n, r, i) {
	return typeof t != "number" || !isFinite(t) ? i : e(t, n, r);
}
function _(e) {
	let r = {};
	i.has(e.accentColor) && (r.accentColor = e.accentColor), h.has(e.colorMode) && (r.colorMode = e.colorMode), p.has(e.preferredDarkTheme) && !t(e.preferredDarkTheme) && (r.preferredDarkTheme = e.preferredDarkTheme), p.has(e.preferredLightTheme) && t(e.preferredLightTheme) && (r.preferredLightTheme = e.preferredLightTheme), typeof e.sidebarCollapsed == "boolean" && (r.sidebarCollapsed = e.sidebarCollapsed), typeof e.reducedMotion == "boolean" && (r.reducedMotion = e.reducedMotion);
	let a = e.sidebarWidth;
	if (typeof a == "number" && (r.sidebarWidth = g(a, 140, 400, v.sidebarWidth)), e.themeOverrides && typeof e.themeOverrides == "object") {
		let t = {};
		for (let [r, i] of Object.entries(e.themeOverrides)) {
			if (!p.has(r) || !i || typeof i != "object") continue;
			let e = i, a = n[r];
			t[r] = {
				uiFont: m.has(e.uiFont) ? e.uiFont : a.uiFont,
				headingFont: m.has(e.headingFont) ? e.headingFont : a.headingFont,
				proseFont: m.has(e.proseFont) ? e.proseFont : a.proseFont,
				controlFont: m.has(e.controlFont) ? e.controlFont : a.controlFont,
				labelFont: m.has(e.labelFont) ? e.labelFont : a.labelFont,
				navigationFont: m.has(e.navigationFont) ? e.navigationFont : a.navigationFont,
				dataFont: m.has(e.dataFont) ? e.dataFont : a.dataFont,
				codeFont: m.has(e.codeFont) ? e.codeFont : a.codeFont,
				fontSize: g(e.fontSize, 11, 18, a.fontSize),
				borderRadius: g(e.borderRadius, 0, 16, a.borderRadius),
				borderWidth: g(e.borderWidth, 1, 3, a.borderWidth),
				tracking: g(e.tracking, 0, .3, a.tracking),
				lineHeight: g(e.lineHeight, 1.2, 2, a.lineHeight),
				density: g(e.density, .18, .32, a.density)
			};
		}
		r.themeOverrides = t;
	}
	return r;
}
var v = {
	accentColor: "purple",
	sidebarCollapsed: !1,
	sidebarWidth: 220,
	reducedMotion: !1,
	colorMode: "dark",
	preferredDarkTheme: "dark",
	preferredLightTheme: "light",
	themeOverrides: {}
};
function y(e, t) {
	let n = {
		...v,
		..._(t ?? {})
	};
	if (typeof localStorage > "u") return n;
	try {
		let t = localStorage.getItem(e);
		if (t) return {
			...n,
			..._(JSON.parse(t))
		};
	} catch (e) {
		console.warn("[SettingsProvider] Failed to load settings:", e);
	}
	return n;
}
function b(e, t) {
	let r = n[e] ?? n.dark;
	return t[e] ? {
		...r,
		...t[e]
	} : r;
}
function x(e, t) {
	return e.uiFont === t.uiFont && e.headingFont === t.headingFont && e.proseFont === t.proseFont && e.controlFont === t.controlFont && e.labelFont === t.labelFont && e.navigationFont === t.navigationFont && e.dataFont === t.dataFont && e.codeFont === t.codeFont && e.fontSize === t.fontSize && e.borderRadius === t.borderRadius && e.borderWidth === t.borderWidth && e.tracking === t.tracking && e.lineHeight === t.lineHeight && e.density === t.density;
}
function S({ children: e, storageKey: t = f, initialSettings: i, forcedTheme: p, themePair: m, customAccent: h }) {
	let [g, _] = l(() => y(t, i)), v = c(() => m ? {
		...g,
		preferredLightTheme: m.light,
		preferredDarkTheme: m.dark
	} : g, [g, m]), [S, C] = l(() => typeof window < "u" && window.matchMedia("(prefers-color-scheme: dark)").matches);
	s(() => {
		if (typeof window > "u") return;
		let e = window.matchMedia("(prefers-color-scheme: dark)"), t = (e) => C(e.matches);
		return e.addEventListener("change", t), () => e.removeEventListener("change", t);
	}, []);
	let w = c(() => p || (v.colorMode === "light" ? v.preferredLightTheme : v.colorMode === "dark" || S ? v.preferredDarkTheme : v.preferredLightTheme), [
		p,
		v.colorMode,
		v.preferredDarkTheme,
		v.preferredLightTheme,
		S
	]), [T, E] = l(() => b(w, v.themeOverrides));
	s(() => {
		E(b(w, v.themeOverrides));
	}, [w]);
	let D = o((e) => {
		_((n) => {
			let r = {
				...n,
				...e
			};
			try {
				localStorage.setItem(t, JSON.stringify(r));
			} catch (e) {
				console.warn("[SettingsProvider] Failed to persist settings:", e);
			}
			return r;
		});
	}, [t]), O = h?.light, k = h?.dark;
	s(() => {
		a(document.documentElement.style, v.accentColor, w, O !== void 0 || k !== void 0 ? {
			light: O ?? "",
			dark: k ?? ""
		} : void 0);
	}, [
		v.accentColor,
		w,
		O,
		k
	]), s(() => {
		document.documentElement.classList.toggle("reduced-motion", v.reducedMotion);
	}, [v.reducedMotion]), s(() => {
		let e = document.documentElement, t = T.borderRadius;
		e.style.fontSize = `${T.fontSize / 13 * 100}%`, e.style.setProperty("--font-ui", d[T.uiFont]), e.style.setProperty("--font-heading", d[T.headingFont]), e.style.setProperty("--font-prose", d[T.proseFont]), e.style.setProperty("--font-control", d[T.controlFont]), e.style.setProperty("--font-label", d[T.labelFont]), e.style.setProperty("--font-navigation", d[T.navigationFont]), e.style.setProperty("--font-data", d[T.dataFont]), e.style.setProperty("--font-code", d[T.codeFont]), e.style.setProperty("--ui-radius", t === 0 ? "0" : `${Math.round(t * 2 / 3)}px`), e.style.setProperty("--ui-radius-md", t === 0 ? "0" : `${t}px`), e.style.setProperty("--ui-radius-lg", t === 0 ? "0" : `${Math.round(t * 4 / 3)}px`), e.style.setProperty("--ui-radius-xl", t === 0 ? "0" : `${t * 2}px`), e.style.setProperty("--ui-border-width", `${T.borderWidth}px`), e.style.setProperty("--ui-tracking", `${T.tracking}em`), e.style.setProperty("--ui-line-height", String(T.lineHeight)), e.style.setProperty("--ui-density", `${T.density}rem`);
	}, [T]);
	let A = c(() => b(w, v.themeOverrides), [w, v.themeOverrides]), j = w in v.themeOverrides, M = !x(T, A), N = o(() => {
		D({ themeOverrides: {
			...v.themeOverrides,
			[w]: { ...T }
		} });
	}, [
		D,
		v.themeOverrides,
		w,
		T
	]), P = o(() => {
		let e = { ...v.themeOverrides };
		delete e[w], D({ themeOverrides: e }), E(n[w] ?? n.dark);
	}, [
		D,
		v.themeOverrides,
		w
	]), F = c(() => ({
		fixedThemePair: !!m,
		fontSize: T.fontSize,
		setFontSize: (e) => E((t) => ({
			...t,
			fontSize: e
		})),
		accentColor: v.accentColor,
		setAccentColor: (e) => D({ accentColor: e }),
		sidebarCollapsed: v.sidebarCollapsed,
		setSidebarCollapsed: (e) => D({ sidebarCollapsed: e }),
		sidebarWidth: v.sidebarWidth,
		setSidebarWidth: (e) => D({ sidebarWidth: e }),
		reducedMotion: v.reducedMotion,
		setReducedMotion: (e) => D({ reducedMotion: e }),
		colorMode: v.colorMode,
		setColorMode: (e) => D({ colorMode: e }),
		preferredDarkTheme: v.preferredDarkTheme,
		setPreferredDarkTheme: (e) => D({ preferredDarkTheme: e }),
		preferredLightTheme: v.preferredLightTheme,
		setPreferredLightTheme: (e) => D({ preferredLightTheme: e }),
		resolvedTheme: w,
		uiFont: T.uiFont,
		headingFont: T.headingFont,
		proseFont: T.proseFont,
		controlFont: T.controlFont,
		labelFont: T.labelFont,
		navigationFont: T.navigationFont,
		dataFont: T.dataFont,
		codeFont: T.codeFont,
		borderRadius: T.borderRadius,
		borderWidth: T.borderWidth,
		tracking: T.tracking,
		lineHeight: T.lineHeight,
		density: T.density,
		setUiFont: (e) => E((t) => ({
			...t,
			uiFont: e
		})),
		setHeadingFont: (e) => E((t) => ({
			...t,
			headingFont: e
		})),
		setProseFont: (e) => E((t) => ({
			...t,
			proseFont: e
		})),
		setControlFont: (e) => E((t) => ({
			...t,
			controlFont: e
		})),
		setLabelFont: (e) => E((t) => ({
			...t,
			labelFont: e
		})),
		setNavigationFont: (e) => E((t) => ({
			...t,
			navigationFont: e
		})),
		setDataFont: (e) => E((t) => ({
			...t,
			dataFont: e
		})),
		setCodeFont: (e) => E((t) => ({
			...t,
			codeFont: e
		})),
		setBorderRadius: (e) => E((t) => ({
			...t,
			borderRadius: e
		})),
		setBorderWidth: (e) => E((t) => ({
			...t,
			borderWidth: e
		})),
		setTracking: (e) => E((t) => ({
			...t,
			tracking: e
		})),
		setLineHeight: (e) => E((t) => ({
			...t,
			lineHeight: e
		})),
		setDensity: (e) => E((t) => ({
			...t,
			density: e
		})),
		saveThemeCustomization: N,
		resetThemeCustomization: P,
		hasThemeOverrides: j,
		isCustomized: M
	}), [
		v,
		m,
		D,
		T,
		w,
		N,
		P,
		j,
		M
	]);
	return /* @__PURE__ */ u(r.Provider, {
		value: F,
		children: e
	});
}
//#endregion
export { S as SettingsProvider };
