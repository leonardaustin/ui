import { isLightTheme as e } from "../config/theme.js";
//#region src/providers/accentColors.ts
var t = {
	purple: {
		base: "#7a59fc",
		onAccent: "#ffffff",
		hover: "#6B4AEB",
		active: "#5A39DA",
		muted: "rgba(124,92,252,0.15)",
		subtle: "rgba(124,92,252,0.08)"
	},
	blue: {
		base: "#3B82F6",
		onAccent: "#000000",
		hover: "#326dec",
		active: "#416ce5",
		muted: "rgba(59,130,246,0.15)",
		subtle: "rgba(59,130,246,0.08)"
	},
	green: {
		base: "#15803D",
		onAccent: "#ffffff",
		hover: "#166534",
		active: "#14532D",
		muted: "rgba(34,197,94,0.15)",
		subtle: "rgba(34,197,94,0.08)"
	},
	teal: {
		base: "#0F766E",
		onAccent: "#ffffff",
		hover: "#115E59",
		active: "#134E4A",
		muted: "rgba(20,184,166,0.15)",
		subtle: "rgba(20,184,166,0.08)"
	},
	orange: {
		base: "#C2410C",
		onAccent: "#ffffff",
		hover: "#9A3412",
		active: "#7C2D12",
		muted: "rgba(249,115,22,0.15)",
		subtle: "rgba(249,115,22,0.08)"
	},
	red: {
		base: "#EF4444",
		onAccent: "#000000",
		hover: "#dd2e2e",
		active: "#df2a2a",
		muted: "rgba(239,68,68,0.15)",
		subtle: "rgba(239,68,68,0.08)"
	},
	pink: {
		base: "#EC4899",
		onAccent: "#000000",
		hover: "#DB2777",
		active: "#df1c6d",
		muted: "rgba(236,72,153,0.15)",
		subtle: "rgba(236,72,153,0.08)"
	},
	indigo: {
		base: "#6265f1",
		onAccent: "#ffffff",
		hover: "#4F46E5",
		active: "#4338CA",
		muted: "rgba(99,102,241,0.15)",
		subtle: "rgba(99,102,241,0.08)"
	}
}, n = new Set(Object.keys(t));
function r(e) {
	return e === "publicServiceLight" || e === "publicServiceDark";
}
function i(e) {
	return e === "studioLight" || e === "studioDark" || r(e);
}
function a(e) {
	if (typeof e != "string") return null;
	let t = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(e);
	if (!t) return null;
	let n = t[1].length === 3 ? t[1].replace(/./g, (e) => e + e) : t[1], r = parseInt(n, 16);
	return [
		r >> 16 & 255,
		r >> 8 & 255,
		r & 255
	];
}
function o([e, t, n]) {
	let [r, i, a] = [
		e,
		t,
		n
	].map((e) => {
		let t = e / 255;
		return t <= .03928 ? t / 12.92 : ((t + .055) / 1.055) ** 2.4;
	});
	return .2126 * r + .7152 * i + .0722 * a;
}
var s = (e) => "#" + e.map((e) => Math.round(e).toString(16).padStart(2, "0")).join(""), c = (e, t, n) => e.map((e) => e + (t - e) * n);
function l(e) {
	let t = a(e);
	if (!t) return null;
	let n = o(t), r = 1.05 / (n + .05) >= (n + .05) / .05, i = r ? 0 : 255;
	return {
		base: s(t),
		onAccent: r ? "#ffffff" : "#000000",
		hover: s(c(t, i, .12)),
		active: s(c(t, i, .24)),
		muted: `rgba(${t.join(",")},0.15)`,
		subtle: `rgba(${t.join(",")},0.08)`
	};
}
function u(n, a, o, s) {
	let c = s && !r(o) ? l(o && e(o) ? s.light : s.dark) : null;
	if (!c && i(o)) {
		for (let e of [
			"--accent",
			"--accent-fg",
			"--text-on-accent",
			"--accent-hover",
			"--accent-active",
			"--accent-muted",
			"--accent-subtle"
		]) n.removeProperty(e);
		return;
	}
	let u = c ?? t[a];
	if (n.setProperty("--accent", u.base), o === "studioLight" || o === "studioDark") {
		let e = o === "studioLight" ? "black 56%" : "white 51%";
		n.setProperty("--accent-fg", `color-mix(in srgb, var(--accent), ${e})`);
	} else n.removeProperty?.("--accent-fg");
	n.setProperty("--text-on-accent", u.onAccent);
	let d = u.onAccent === "#ffffff";
	n.setProperty("--accent-hover", d ? u.hover : `var(--glass-accent-hover, ${u.hover})`), n.setProperty("--accent-active", d ? u.active : `var(--glass-accent-active, ${u.active})`), n.setProperty("--accent-muted", u.muted), n.setProperty("--accent-subtle", u.subtle);
}
//#endregion
export { n as VALID_ACCENTS, u as applyAccentColors, i as usesThemeAccent };
