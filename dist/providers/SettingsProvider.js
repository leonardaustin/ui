import { clamp as e } from "../lib/math.js";
import { isLightTheme as t, themeDefaults as n } from "../config/theme.js";
import { SettingsContext as r } from "./SettingsContext.js";
import { VALID_ACCENTS as i, applyAccentColors as a, customAccentPalette as o, isStudio as s, studioColor as c, usesThemeAccent as l } from "./accentColors.js";
import { FONT_STACKS as u, customizationProperties as d } from "./themeCustomization.js";
import { useCallback as f, useEffect as p, useMemo as m, useState as h } from "react";
import { jsx as g } from "react/jsx-runtime";
//#region src/providers/SettingsProvider.tsx
var _ = "leonardaustin-ui-settings", v = new Set(Object.keys(n)), y = new Set(Object.keys(u)), b = new Set([
	"light",
	"dark",
	"system"
]);
function x(t, n, r, i) {
	return typeof t != "number" || !isFinite(t) ? i : e(t, n, r);
}
function S(e) {
	let r = {};
	c(e.studioAccent) && (r.studioAccent = e.studioAccent), e.accentColor === null ? r.accentColor = void 0 : i.has(e.accentColor) && (r.accentColor = e.accentColor), b.has(e.colorMode) && (r.colorMode = e.colorMode), v.has(e.preferredDarkTheme) && !t(e.preferredDarkTheme) && (r.preferredDarkTheme = e.preferredDarkTheme), v.has(e.preferredLightTheme) && t(e.preferredLightTheme) && (r.preferredLightTheme = e.preferredLightTheme), typeof e.sidebarCollapsed == "boolean" && (r.sidebarCollapsed = e.sidebarCollapsed), typeof e.reducedMotion == "boolean" && (r.reducedMotion = e.reducedMotion);
	let a = e.sidebarWidth;
	if (typeof a == "number" && (r.sidebarWidth = x(a, 140, 400, C.sidebarWidth)), e.themeOverrides && typeof e.themeOverrides == "object") {
		let t = {};
		for (let [r, i] of Object.entries(e.themeOverrides)) {
			if (!v.has(r) || !i || typeof i != "object") continue;
			let e = i, a = n[r];
			t[r] = {
				uiFont: y.has(e.uiFont) ? e.uiFont : a.uiFont,
				headingFont: y.has(e.headingFont) ? e.headingFont : a.headingFont,
				proseFont: y.has(e.proseFont) ? e.proseFont : a.proseFont,
				controlFont: y.has(e.controlFont) ? e.controlFont : a.controlFont,
				labelFont: y.has(e.labelFont) ? e.labelFont : a.labelFont,
				navigationFont: y.has(e.navigationFont) ? e.navigationFont : a.navigationFont,
				dataFont: y.has(e.dataFont) ? e.dataFont : a.dataFont,
				codeFont: y.has(e.codeFont) ? e.codeFont : a.codeFont,
				fontSize: x(e.fontSize, 11, 18, a.fontSize),
				borderRadius: x(e.borderRadius, 0, 16, a.borderRadius),
				borderWidth: x(e.borderWidth, 1, 3, a.borderWidth),
				tracking: x(e.tracking, 0, .3, a.tracking),
				lineHeight: x(e.lineHeight, 1.2, 2, a.lineHeight),
				density: x(e.density, .18, .32, a.density)
			};
		}
		r.themeOverrides = t;
	}
	return r;
}
var C = {
	studioAccent: "blue",
	sidebarCollapsed: !1,
	sidebarWidth: 220,
	reducedMotion: !1,
	colorMode: "dark",
	preferredDarkTheme: "studioDark",
	preferredLightTheme: "studioLight",
	themeOverrides: {}
};
function w(e, t) {
	let n = {
		...C,
		...S(t ?? {})
	};
	if (typeof localStorage > "u") return n;
	try {
		let t = localStorage.getItem(e);
		if (t) return {
			...n,
			...S(JSON.parse(t))
		};
	} catch (e) {
		console.warn("[SettingsProvider] Failed to load settings:", e);
	}
	return n;
}
function T(e, t) {
	let r = n[e] ?? n.studioDark;
	return t[e] ? {
		...r,
		...t[e]
	} : r;
}
function E(e, t) {
	return e.uiFont === t.uiFont && e.headingFont === t.headingFont && e.proseFont === t.proseFont && e.controlFont === t.controlFont && e.labelFont === t.labelFont && e.navigationFont === t.navigationFont && e.dataFont === t.dataFont && e.codeFont === t.codeFont && e.fontSize === t.fontSize && e.borderRadius === t.borderRadius && e.borderWidth === t.borderWidth && e.tracking === t.tracking && e.lineHeight === t.lineHeight && e.density === t.density;
}
function D({ children: e, storageKey: i = _, initialSettings: u, forcedTheme: v, themePair: y, customAccent: b }) {
	let [x, S] = h(() => w(i, u)), C = m(() => y ? {
		...x,
		preferredLightTheme: y.light,
		preferredDarkTheme: y.dark
	} : x, [x, y]), [D, O] = h(() => typeof window < "u" && window.matchMedia("(prefers-color-scheme: dark)").matches);
	p(() => {
		if (typeof window > "u") return;
		let e = window.matchMedia("(prefers-color-scheme: dark)"), t = (e) => O(e.matches);
		return e.addEventListener("change", t), () => e.removeEventListener("change", t);
	}, []);
	let k = m(() => v || (C.colorMode === "light" ? C.preferredLightTheme : C.colorMode === "dark" || D ? C.preferredDarkTheme : C.preferredLightTheme), [
		v,
		C.colorMode,
		C.preferredDarkTheme,
		C.preferredLightTheme,
		D
	]), [A, j] = h(() => T(k, C.themeOverrides));
	p(() => {
		j(T(k, C.themeOverrides));
	}, [k]);
	let M = f((e) => {
		S((t) => {
			let n = {
				...t,
				...e
			};
			try {
				localStorage.setItem(i, JSON.stringify(n, (e, t) => e === "accentColor" && t === void 0 ? null : t));
			} catch (e) {
				console.warn("[SettingsProvider] Failed to persist settings:", e);
			}
			return n;
		});
	}, [i]), N = b?.light, P = b?.dark, F = !l(k) && !!o(t(k) ? N : P);
	p(() => {
		a(document.documentElement.style, C.accentColor, k, N !== void 0 || P !== void 0 ? {
			light: N ?? "",
			dark: P ?? ""
		} : void 0, C.studioAccent);
	}, [
		C.studioAccent,
		C.accentColor,
		k,
		N,
		P
	]), p(() => {
		document.documentElement.classList.toggle("reduced-motion", C.reducedMotion);
	}, [C.reducedMotion]), p(() => {
		for (let [e, t] of d(A)) document.documentElement.style.setProperty(e, t);
	}, [A]);
	let I = m(() => T(k, C.themeOverrides), [k, C.themeOverrides]), L = k in C.themeOverrides, R = !E(A, I), z = f(() => {
		M({ themeOverrides: {
			...C.themeOverrides,
			[k]: { ...A }
		} });
	}, [
		M,
		C.themeOverrides,
		k,
		A
	]), B = f(() => {
		let e = { ...C.themeOverrides };
		delete e[k], M({ themeOverrides: e }), j(n[k] ?? n.studioDark);
	}, [
		M,
		C.themeOverrides,
		k
	]), V = m(() => ({
		fixedThemePair: !!y,
		fontSize: A.fontSize,
		setFontSize: (e) => j((t) => ({
			...t,
			fontSize: e
		})),
		fixedAccent: F,
		studioAccent: s(k) ? {
			value: C.studioAccent,
			color: c(C.studioAccent, k),
			setValue: (e) => M({ studioAccent: c(e) ? e : "blue" })
		} : void 0,
		accentColor: C.accentColor,
		setAccentColor: (e) => M({ accentColor: e }),
		sidebarCollapsed: C.sidebarCollapsed,
		setSidebarCollapsed: (e) => M({ sidebarCollapsed: e }),
		sidebarWidth: C.sidebarWidth,
		setSidebarWidth: (e) => M({ sidebarWidth: e }),
		reducedMotion: C.reducedMotion,
		setReducedMotion: (e) => M({ reducedMotion: e }),
		colorMode: C.colorMode,
		setColorMode: (e) => M({ colorMode: e }),
		preferredDarkTheme: C.preferredDarkTheme,
		setPreferredDarkTheme: (e) => M({ preferredDarkTheme: e }),
		preferredLightTheme: C.preferredLightTheme,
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
		C,
		y,
		M,
		A,
		k,
		z,
		B,
		L,
		R
	]);
	return /* @__PURE__ */ g(r.Provider, {
		value: V,
		children: e
	});
}
//#endregion
export { D as SettingsProvider };
