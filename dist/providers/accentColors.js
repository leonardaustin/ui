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
	return e === "studioLight" || e === "studioDark";
}
var a = "#0969da", o = "#196ae0";
function s(e, r) {
	if (e === "blue") return r === "studioDark" ? o : a;
	if (e === "mint") return "#2dd4a2";
	if (typeof e == "string" && n.has(e)) return t[e].base.toLowerCase();
	let i = c(e);
	return i ? u(i) : void 0;
}
function c(e) {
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
function l([e, t, n]) {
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
var u = (e) => "#" + e.map((e) => Math.round(e).toString(16).padStart(2, "0")).join(""), d = (e, t, n) => e.map((e) => e + (t - e) * n);
function f(e) {
	let t = c(e);
	if (!t) return null;
	let n = l(t), r = 1.05 / (n + .05) >= (n + .05) / .05, i = r ? 0 : 255;
	return {
		base: u(t),
		onAccent: r ? "#ffffff" : "#000000",
		hover: u(d(t, i, .12)),
		active: u(d(t, i, .24)),
		muted: `rgba(${t.join(",")},0.15)`,
		subtle: `rgba(${t.join(",")},0.08)`
	};
}
function p(e, t) {
	let n = t ? [
		33,
		38,
		45
	] : [
		234,
		238,
		242
	];
	for (let r = 0; r <= 100; r++) {
		let i = d(e, t ? 255 : 0, r / 100).map(Math.round), a = n.map((e, t) => e * .85 + i[t] * .15), o = (l(i) + .05) / (l(a) + .05);
		if (t ? o >= 4.5 : o <= 1 / 4.5) return i;
	}
	return n.map(() => t ? 255 : 0);
}
var m = [
	"--accent-fg",
	"--border-focus",
	"--shadow-focus"
], h = /* @__PURE__ */ new WeakMap();
function g(n, a, o, g, _) {
	let v = i(o), y = g && !r(o) ? f(o && e(o) ? g.light : g.dark) : null, b = y;
	if (!b && !r(o) && (v ? _ !== "blue" && (b = f(s(_))) : b = a ? t[a] : null), v && b) {
		h.has(n) || h.set(n, m.map((e) => n.getPropertyValue(e)));
		let e = c(b.base), t = p(e, o === "studioDark"), r = u(t);
		if (n.setProperty("--accent-fg", r), n.setProperty("--border-focus", r), n.setProperty("--shadow-focus", "0 0 0 2px " + r), b.muted = `rgba(${t.join(",")},0.15)`, b.subtle = `rgba(${t.join(",")},0.08)`, !y) {
			let t = b.onAccent === "#ffffff", n = t ? 255 : 0, r = d(e, n, .2).map(Math.round), i = l(r) + .05;
			(t ? 1.05 / i : i / .05) >= 4.5 && (b.hover = u(d(e, n, .1)), b.active = u(r));
		}
	} else h.get(n)?.forEach((e, t) => {
		e ? n.setProperty(m[t], e) : n.removeProperty(m[t]);
	}), h.delete(n);
	if (!b) {
		for (let e of [
			"--accent",
			"--text-on-accent",
			"--accent-hover",
			"--accent-active",
			"--accent-muted",
			"--accent-subtle"
		]) n.removeProperty(e);
		return;
	}
	n.setProperty("--accent", b.base), n.setProperty("--text-on-accent", b.onAccent);
	let x = b.onAccent === "#ffffff";
	n.setProperty("--accent-hover", x ? b.hover : `var(--glass-accent-hover, ${b.hover})`), n.setProperty("--accent-active", x ? b.active : `var(--glass-accent-active, ${b.active})`), n.setProperty("--accent-muted", b.muted), n.setProperty("--accent-subtle", b.subtle);
}
//#endregion
export { n as VALID_ACCENTS, g as applyAccentColors, f as customAccentPalette, i as isStudio, s as studioColor, r as usesThemeAccent };
