import { isLightTheme as e, themeItems as t } from "../../config/theme.js";
import { useSettings as n } from "../../hooks/useSettings.js";
import { ColorModeSwitch as r } from "./ColorModeSwitch.js";
import { usesThemeAccent as i } from "../../providers/accentColors.js";
import { StudioAccentControls as a } from "./StudioAccentControls.js";
import { jsx as o, jsxs as s } from "react/jsx-runtime";
//#region src/components/app-shell/ThemePicker.tsx
var c = (e) => e.replace(/ (Light|Dark)$/, ""), l = [...new Set(t.map(({ label: e }) => c(e)))].map((n) => {
	let r = t.filter(({ label: e }) => c(e) === n);
	return {
		name: n,
		light: r.find(({ value: t }) => e(t)),
		dark: r.find(({ value: t }) => !e(t))
	};
}).sort((e, t) => Number(t.name === "Studio") - Number(e.name === "Studio"));
function u() {
	let t = n(), { resolvedTheme: c, fixedAccent: u, fixedThemePair: d } = t, f = e(c);
	function p({ light: e, dark: n }) {
		e && t.setPreferredLightTheme(e.value), n && t.setPreferredDarkTheme(n.value), f && !e && t.setColorMode("dark"), !f && !n && t.setColorMode("light");
	}
	return /* @__PURE__ */ s("div", {
		role: "group",
		"aria-label": "Appearance",
		className: "ui-theme-picker",
		children: [/* @__PURE__ */ s("div", { children: [!t.hideColorModeToggle && /* @__PURE__ */ o(r, {}), !d && l.map((e) => {
			let t = (f ? e.light : e.dark) ?? e.dark;
			return /* @__PURE__ */ s("button", {
				type: "button",
				"aria-pressed": e.light?.value === c || e.dark?.value === c,
				className: "ui-theme-choice",
				onClick: () => p(e),
				children: [/* @__PURE__ */ o("span", {
					"aria-hidden": "true",
					style: { background: `linear-gradient(135deg, ${t?.preview.bg} 50%, ${t?.preview.fg} 50%)` }
				}), e.name]
			}, e.name);
		})] }), !u && /* @__PURE__ */ o("div", { children: i(c) ? /* @__PURE__ */ o("span", {
			className: "text-text-secondary text-xs",
			children: "This theme uses its own accent."
		}) : /* @__PURE__ */ o(a, {}) })]
	});
}
//#endregion
export { u as ThemePicker };
