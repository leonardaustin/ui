import { cn as e } from "../../lib/cn.js";
import { useClassNameWarning as t } from "../../lib/dev.js";
import { resolveChartColor as n } from "../../lib/seriesColors.js";
import { ValueGrid as r } from "./ChartGrid.js";
import { svgState as i } from "./ChartState.js";
import { clamp as ee } from "../../lib/math.js";
import { checkChartName as a, checkChartTone as o, estimateTooltipWidth as s, formatCompactValue as c, getPositiveValue as l, getSvgTooltipPosition as u, truncateChartLabel as d } from "./chartUtils.js";
import { useBarChartSize as f } from "./useChartSize.js";
import { getBarAxisLayout as p, useBarNavigation as m } from "./barChartUtils.js";
import { useMemo as h } from "react";
import { jsx as g, jsxs as _ } from "react/jsx-runtime";
//#region src/components/charts/VerticalBarChart.tsx
var v = [
	1,
	.85,
	.7,
	.55,
	.45,
	.35,
	.25
], y = {
	top: 20,
	right: 8,
	bottom: 24,
	left: 40
};
function b({ gridLines: b, loading: x, emptyMessage: S, tone: C, data: w, onDatumActivate: T, height: te = 180, maxValue: E, valueFormatter: ne, tooltipValueFormatter: re, labelFormatter: D, maxLabelLength: O, xLabelCount: k = 7, barGap: A = 6, minBarWidth: j = 4, "aria-label": M, className: N, ref: P, ...F }) {
	t("VerticalBarChart", N), a("VerticalBarChart", M), o("VerticalBarChart", C);
	let { rootRef: I, size: L, viewBoxWidth: R } = f(P), z = m(w, T, F), { hoverIndex: B, setHoverIndex: V } = z, H = Math.max(y.top + y.bottom + 1, te), U = L?.height ?? H, W = h(() => w.map((e, t) => D?.(e.label, e, t) ?? e.label), [w, D]), G = h(() => W.map((e) => d(e, O)), [W, O]), { left: K, plotWidth: q, indices: J } = h(() => p(G, k, L?.width, y), [
		G,
		k,
		L?.width
	]), Y = Math.max(1, U - y.top - y.bottom), X = E === void 0 ? Math.max(...w.map((e) => l(e.value)), 1) : Math.max(l(E), 1), ie = Math.max(0, A), ae = Math.max(1, j), oe = w.length > 1 ? Math.max(0, (q - w.length * ae) / Math.max(w.length - 1, 1)) : 0, Z = w.length > 1 ? Math.min(ie, oe) : 0, Q = w.length > 0 ? Math.max(0, (q - Z * Math.max(w.length - 1, 0)) / w.length) : 0, $ = ne ?? c, se = re ?? ((e) => e.toLocaleString());
	return x || !w.length ? i({
		loading: x,
		emptyMessage: S
	}, M, H, /* @__PURE__ */ g("svg", {
		...F,
		ref: I,
		className: N
	})) : /* @__PURE__ */ _("svg", {
		ref: I,
		...F,
		width: "100%",
		height: L && H,
		viewBox: `0 0 ${R} ${U}`,
		className: e("select-none", N),
		...z.chartProps,
		"aria-label": M,
		children: [
			/* @__PURE__ */ g("text", {
				x: K - 6,
				y: y.top + 4,
				textAnchor: "end",
				fill: "var(--text-tertiary)",
				fontSize: 10,
				children: $(X)
			}),
			/* @__PURE__ */ g("text", {
				x: K - 6,
				y: y.top + Y,
				textAnchor: "end",
				dominantBaseline: "central",
				fill: "var(--text-tertiary)",
				fontSize: 10,
				children: "0"
			}),
			/* @__PURE__ */ g("line", {
				x1: K,
				y1: y.top + Y,
				x2: K + q,
				y2: y.top + Y,
				stroke: "var(--border)",
				strokeWidth: 1
			}),
			/* @__PURE__ */ g(r, {
				gridLines: b,
				left: K,
				right: K + q,
				top: y.top,
				bottom: y.top + Y,
				max: X,
				format: $,
				x: Array.from(J, (e) => K + e * (Q + Z) + Q / 2)
			}),
			w.map((e, t) => {
				let r = K + t * (Q + Z), i = ee(l(e.value), 0, X) / X * Y, a = y.top + Y - i, o = B === t, c = W[t], d = G[t], f = d !== c, p = se(e.value), m = n({ tone: e.tone ?? C });
				return /* @__PURE__ */ _("g", {
					...z.barProps(t),
					onMouseEnter: () => V(t),
					onMouseLeave: () => V(null),
					onPointerEnter: () => V(t),
					onPointerDown: () => V(t),
					onPointerLeave: () => V(null),
					onFocus: () => V(t),
					onBlur: () => V(null),
					"aria-label": `${c}: ${p}`,
					children: [
						/* @__PURE__ */ g("rect", {
							x: r,
							y: y.top,
							width: Q,
							height: Y,
							fill: "transparent"
						}),
						/* @__PURE__ */ g("rect", {
							x: r,
							y: a,
							width: Q,
							height: i,
							fill: m,
							rx: 6,
							opacity: o ? 1 : v[t % v.length],
							style: { transition: "all 150ms" }
						}),
						J.has(t) && /* @__PURE__ */ _("text", {
							x: r + Q / 2,
							y: U - 4,
							textAnchor: "middle",
							fill: "var(--text-tertiary)",
							fontSize: 10,
							children: [f && /* @__PURE__ */ g("title", { children: c }), d]
						}),
						o && (() => {
							let e = u(r + Q / 2, a, {
								boundsHeight: U,
								boundsWidth: R,
								height: 24,
								offset: 8,
								width: s([c, p], {
									maxWidth: 180,
									minWidth: 72
								})
							}), t = e.x + e.width / 2;
							return /* @__PURE__ */ _("g", {
								pointerEvents: "none",
								children: [/* @__PURE__ */ g("rect", {
									x: e.x,
									y: e.y,
									width: e.width,
									height: e.height,
									rx: 4,
									fill: "var(--bg-tooltip, var(--bg-tertiary))",
									stroke: m,
									strokeWidth: 1
								}), /* @__PURE__ */ g("text", {
									x: t,
									y: e.y + 15,
									textAnchor: "middle",
									fill: "var(--text-primary)",
									fontSize: 10,
									fontWeight: 600,
									children: p
								})]
							});
						})()
					]
				}, e.label);
			})
		]
	});
}
//#endregion
export { b as VerticalBarChart };
