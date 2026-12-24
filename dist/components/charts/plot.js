import { cn as e } from "../../lib/cn.js";
import { useClassNameWarning as t } from "../../lib/dev.js";
import { svgState as n } from "./ChartState.js";
import { checkChartName as r, estimateTextWidth as i, formatCompactValue as a, getFittingLabelCount as o, getLabelIndices as s } from "./chartUtils.js";
import { useBarChartSize as c } from "./useChartSize.js";
import { useBarNavigation as l } from "./barChartUtils.js";
import { createElement as u } from "react";
//#region src/components/charts/plot.ts
function d(i, a, { ref: o, className: s, height: d = 240, loading: f, emptyMessage: p, onPointerLeave: m, ...h }, g) {
	t(a, s), r(a, h["aria-label"]);
	let { rootRef: _, size: v, viewBoxWidth: y } = c(o), { chartProps: b, barProps: x, hoverIndex: S, setHoverIndex: C } = l(i, void 0, h, g), w = v?.height ?? Math.max(64, d), T = S !== null && i[S] !== void 0 ? S : null, E = (e = p) => n({
		loading: f,
		emptyMessage: e
	}, h["aria-label"], Math.max(64, d), u("svg", {
		...h,
		onPointerLeave: m,
		ref: _,
		className: s
	}));
	return {
		empty: E,
		state: f || !i.length ? E() : null,
		width: y,
		height: w,
		active: T,
		svg: {
			...h,
			...b,
			ref: _,
			width: "100%",
			height: Math.max(64, d),
			viewBox: `0 0 ${y} ${w}`,
			className: e("block select-none", s),
			onPointerLeave(e) {
				m?.(e), C(null);
			}
		},
		option(e, t) {
			return {
				...x(e),
				"aria-label": t,
				onPointerEnter: () => C(e),
				onPointerLeave: () => C(null)
			};
		}
	};
}
function f(e, t, n = 11) {
	if (i(e, n) <= t) return e;
	if (t < n * 1.6) return "";
	let r = Math.min(e.length, Math.floor(t / (n * .28)));
	for (; r && i(e.slice(0, r), n) > t - n;) r--;
	return e.slice(0, r) + "…";
}
function p(e) {
	let t = Infinity, n = -Infinity;
	for (let r of e) t = Math.min(t, r), n = Math.max(n, r);
	if (!e.length) return [0, 1];
	if (t === n) {
		let e = Math.abs(t) * .05 || 1;
		return [t - e, n + e];
	}
	return [t, n];
}
function m(e, t, n = 4) {
	let r = Math.min(2 * 2 ** -52 * Math.max(Math.abs(e), Math.abs(t)), (t - e) / (4 * n));
	return Array.from({ length: n + 1 }, (i, a) => {
		if (a === 0) return e;
		if (a === n) return t;
		let o = e + (t - e) * a / n, s = Math.abs(o) <= r ? 0 : Number(o.toPrecision(12));
		return Math.abs(s - o) <= r ? s : o;
	});
}
function h(e) {
	return new Set(e.map(a)).size === e.length ? a : String;
}
function g(e, t, n, r, a, c = 0, { xLabel: l, yLabel: u } = {}) {
	let d = r.map(a), p = (e) => e.reduce((e, t) => Math.max(e, i(t)), 0), m = Math.min(e * .3, Math.max(p(d) + 12, i(n[0] ?? "") / 2 + 4)), h = e - Math.min(e * .2, Math.max(14, i(n.at(-1) ?? "") / 2 + 4)), g = 12 * (r.length - 1);
	t < 40 + g + (l ? 16 : 0) + (u ? 16 : 0) && (l = u = void 0);
	let _ = t - (l ? 24 : 8), v = Math.max(14, c) + (u ? 16 : 0), y = Math.max(v + g, _ - Math.max(18, c + 10)), b = Math.max(1, h - m), x = (e) => m + c + e * Math.max(0, b - 2 * c), S = (e) => y - (e - r[0]) / (r.at(-1) - r[0]) * (y - v), C = s(n.length, Math.min(6, o(n.length, b - 2 * c, p(n))));
	return {
		left: m,
		right: h,
		top: v,
		bottom: y,
		labelY: _,
		xLabel: l,
		yLabel: u,
		x,
		y: S,
		xTicks: C.map((t) => {
			let r = x(n.length === 1 ? .5 : t / (n.length - 1));
			return {
				x: r,
				label: f(n[t], Math.min(r, e - r) * 2 - 2, 10)
			};
		}),
		yTicks: r.map((e, t) => ({
			y: S(e),
			label: f(d[t], m - 8, 10)
		}))
	};
}
//#endregion
export { g as axes, p as extent, f as fitText, h as tickFormatter, m as ticks, d as usePlot };
