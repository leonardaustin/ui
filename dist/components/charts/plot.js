import { cn as e } from "../../lib/cn.js";
import { estimateTextWidth as t, formatCompactValue as n, getFittingLabelCount as r, getLabelIndices as i } from "./chartUtils.js";
import { useBarChartSize as a } from "./useChartSize.js";
import { useBarNavigation as o } from "./barChartUtils.js";
//#region src/components/charts/plot.ts
var s = [
	"var(--blue)",
	"var(--green)",
	"var(--purple)",
	"var(--yellow)",
	"var(--red)"
];
function c(t, n, { ref: r, className: i, height: s = 240, onPointerLeave: c, ...l }, u) {
	let { rootRef: d, size: f, viewBoxWidth: p } = a(r), { chartProps: m, barProps: h, hoverIndex: g, setHoverIndex: _ } = o(t, void 0, l, u), v = f?.height ?? Math.max(64, s);
	return {
		width: p,
		height: v,
		active: g !== null && t[g] !== void 0 ? g : null,
		svg: {
			"aria-label": n,
			...l,
			...m,
			ref: d,
			width: "100%",
			height: Math.max(64, s),
			viewBox: `0 0 ${p} ${v}`,
			className: e("block select-none", i),
			onPointerLeave(e) {
				c?.(e), _(null);
			}
		},
		option(e, t) {
			return {
				...h(e),
				"aria-label": t,
				onPointerEnter: () => _(e),
				onPointerLeave: () => _(null)
			};
		}
	};
}
function l(e, n, r = 11) {
	if (t(e, r) <= n) return e;
	if (n < r * 1.6) return "";
	let i = Math.min(e.length, Math.floor(n / (r * .28)));
	for (; i && t(e.slice(0, i), r) > n - r;) i--;
	return e.slice(0, i) + "…";
}
function u(e) {
	let t = Infinity, n = -Infinity;
	for (let r of e) t = Math.min(t, r), n = Math.max(n, r);
	if (!e.length) return [0, 1];
	if (t === n) {
		let e = Math.abs(t) * .05 || 1;
		return [t - e, n + e];
	}
	return [t, n];
}
function d(e, t, n = 4) {
	let r = Math.min(2 * 2 ** -52 * Math.max(Math.abs(e), Math.abs(t)), (t - e) / (4 * n));
	return Array.from({ length: n + 1 }, (i, a) => {
		if (a === 0) return e;
		if (a === n) return t;
		let o = e + (t - e) * a / n, s = Math.abs(o) <= r ? 0 : Number(o.toPrecision(12));
		return Math.abs(s - o) <= r ? s : o;
	});
}
function f(e) {
	return new Set(e.map(n)).size === e.length ? n : String;
}
function p(e, n, a, o, s, c = 0) {
	let u = o.map(s), d = (e) => e.reduce((e, n) => Math.max(e, t(n)), 0), f = Math.min(e * .3, Math.max(d(u) + 12, t(a[0] ?? "") / 2 + 4)), p = e - Math.min(e * .2, Math.max(14, t(a.at(-1) ?? "") / 2 + 4)), m = Math.max(14, c), h = n - Math.max(26, c + 18), g = Math.max(1, p - f), _ = (e) => f + c + e * Math.max(0, g - 2 * c), v = (e) => h - (e - o[0]) / (o.at(-1) - o[0]) * (h - m), y = i(a.length, Math.min(6, r(a.length, g - 2 * c, d(a))));
	return {
		left: f,
		right: p,
		top: m,
		bottom: h,
		labelY: n - 8,
		x: _,
		y: v,
		xTicks: y.map((t) => {
			let n = _(a.length === 1 ? .5 : t / (a.length - 1));
			return {
				x: n,
				label: l(a[t], Math.min(n, e - n) * 2 - 2, 10)
			};
		}),
		yTicks: o.map((e, t) => ({
			y: v(e),
			label: l(u[t], f - 8, 10)
		}))
	};
}
//#endregion
export { p as axes, u as extent, l as fitText, s as palette, f as tickFormatter, d as ticks, c as usePlot };
