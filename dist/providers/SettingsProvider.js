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
	if (i.has(e.accentColor) && (r.accentColor = e.accentColor), h.has(e.colorMode) && (r.colorMode = e.colorMode), p.has(e.preferredDarkTheme) && !t(e.preferredDarkTheme) && (r.preferredDarkTheme = e.preferredDarkTheme), p.has(e.preferredLightTheme) && t(e.preferredLightTheme) && (r.preferredLightTheme = e.preferredLightTheme), typeof e.sidebarCollapsed == "boolean" && (r.sidebarCollapsed = e.sidebarCollapsed), typeof e.reducedMotion == "boolean" && (r.reducedMotion = e.reducedMotion), typeof e.sidebarWidth == "number" && (r.sidebarWidth = g(e.sidebarWidth, 160, 400, 220)), e.themeOverrides && typeof e.themeOverrides == "object") {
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
function S({ children: e, storageKey: t = f, initialSettings: i, forcedTheme: p, customAccent: m }) {
	let [h, g] = l(() => y(t, i)), [_, v] = l(() => typeof window < "u" && window.matchMedia("(prefers-color-scheme: dark)").matches);
	s(() => {
		if (typeof window > "u") return;
		let e = window.matchMedia("(prefers-color-scheme: dark)"), t = (e) => v(e.matches);
		return e.addEventListener("change", t), () => e.removeEventListener("change", t);
	}, []);
	let S = c(() => p || (h.colorMode === "light" ? h.preferredLightTheme : h.colorMode === "dark" || _ ? h.preferredDarkTheme : h.preferredLightTheme), [
		p,
		h.colorMode,
		h.preferredDarkTheme,
		h.preferredLightTheme,
		_
	]), [C, w] = l(() => b(S, h.themeOverrides));
	s(() => {
		w(b(S, h.themeOverrides));
	}, [S]);
	let T = o((e) => {
		g((n) => {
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
	}, [t]), E = m?.light, D = m?.dark;
	s(() => {
		a(document.documentElement.style, h.accentColor, S, E !== void 0 || D !== void 0 ? {
			light: E ?? "",
			dark: D ?? ""
		} : void 0);
	}, [
		h.accentColor,
		S,
		E,
		D
	]), s(() => {
		document.documentElement.classList.toggle("reduced-motion", h.reducedMotion);
	}, [h.reducedMotion]), s(() => {
		let e = document.documentElement, t = C.borderRadius;
		e.style.fontSize = `${C.fontSize / 13 * 100}%`, e.style.setProperty("--font-ui", d[C.uiFont]), e.style.setProperty("--font-heading", d[C.headingFont]), e.style.setProperty("--font-prose", d[C.proseFont]), e.style.setProperty("--font-control", d[C.controlFont]), e.style.setProperty("--font-label", d[C.labelFont]), e.style.setProperty("--font-navigation", d[C.navigationFont]), e.style.setProperty("--font-data", d[C.dataFont]), e.style.setProperty("--font-code", d[C.codeFont]), e.style.setProperty("--ui-radius", t === 0 ? "0" : `${Math.round(t * 2 / 3)}px`), e.style.setProperty("--ui-radius-md", t === 0 ? "0" : `${t}px`), e.style.setProperty("--ui-radius-lg", t === 0 ? "0" : `${Math.round(t * 4 / 3)}px`), e.style.setProperty("--ui-radius-xl", t === 0 ? "0" : `${t * 2}px`), e.style.setProperty("--ui-border-width", `${C.borderWidth}px`), e.style.setProperty("--ui-tracking", `${C.tracking}em`), e.style.setProperty("--ui-line-height", String(C.lineHeight)), e.style.setProperty("--ui-density", `${C.density}rem`);
	}, [C]);
	let O = c(() => b(S, h.themeOverrides), [S, h.themeOverrides]), k = S in h.themeOverrides, A = !x(C, O), j = o(() => {
		T({ themeOverrides: {
			...h.themeOverrides,
			[S]: { ...C }
		} });
	}, [
		T,
		h.themeOverrides,
		S,
		C
	]), M = o(() => {
		let e = { ...h.themeOverrides };
		delete e[S], T({ themeOverrides: e }), w(n[S] ?? n.dark);
	}, [
		T,
		h.themeOverrides,
		S
	]), N = c(() => ({
		fontSize: C.fontSize,
		setFontSize: (e) => w((t) => ({
			...t,
			fontSize: e
		})),
		accentColor: h.accentColor,
		setAccentColor: (e) => T({ accentColor: e }),
		sidebarCollapsed: h.sidebarCollapsed,
		setSidebarCollapsed: (e) => T({ sidebarCollapsed: e }),
		sidebarWidth: h.sidebarWidth,
		setSidebarWidth: (e) => T({ sidebarWidth: e }),
		reducedMotion: h.reducedMotion,
		setReducedMotion: (e) => T({ reducedMotion: e }),
		colorMode: h.colorMode,
		setColorMode: (e) => T({ colorMode: e }),
		preferredDarkTheme: h.preferredDarkTheme,
		setPreferredDarkTheme: (e) => T({ preferredDarkTheme: e }),
		preferredLightTheme: h.preferredLightTheme,
		setPreferredLightTheme: (e) => T({ preferredLightTheme: e }),
		resolvedTheme: S,
		uiFont: C.uiFont,
		headingFont: C.headingFont,
		proseFont: C.proseFont,
		controlFont: C.controlFont,
		labelFont: C.labelFont,
		navigationFont: C.navigationFont,
		dataFont: C.dataFont,
		codeFont: C.codeFont,
		borderRadius: C.borderRadius,
		borderWidth: C.borderWidth,
		tracking: C.tracking,
		lineHeight: C.lineHeight,
		density: C.density,
		setUiFont: (e) => w((t) => ({
			...t,
			uiFont: e
		})),
		setHeadingFont: (e) => w((t) => ({
			...t,
			headingFont: e
		})),
		setProseFont: (e) => w((t) => ({
			...t,
			proseFont: e
		})),
		setControlFont: (e) => w((t) => ({
			...t,
			controlFont: e
		})),
		setLabelFont: (e) => w((t) => ({
			...t,
			labelFont: e
		})),
		setNavigationFont: (e) => w((t) => ({
			...t,
			navigationFont: e
		})),
		setDataFont: (e) => w((t) => ({
			...t,
			dataFont: e
		})),
		setCodeFont: (e) => w((t) => ({
			...t,
			codeFont: e
		})),
		setBorderRadius: (e) => w((t) => ({
			...t,
			borderRadius: e
		})),
		setBorderWidth: (e) => w((t) => ({
			...t,
			borderWidth: e
		})),
		setTracking: (e) => w((t) => ({
			...t,
			tracking: e
		})),
		setLineHeight: (e) => w((t) => ({
			...t,
			lineHeight: e
		})),
		setDensity: (e) => w((t) => ({
			...t,
			density: e
		})),
		saveThemeCustomization: j,
		resetThemeCustomization: M,
		hasThemeOverrides: k,
		isCustomized: A
	}), [
		h,
		T,
		C,
		S,
		j,
		M,
		k,
		A
	]);
	return /* @__PURE__ */ u(r.Provider, {
		value: N,
		children: e
	});
}
//#endregion
export { S as SettingsProvider };
