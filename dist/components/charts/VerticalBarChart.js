import { cn as e } from "../../lib/cn.js";
import { clamp as t } from "../../lib/math.js";
import { estimateTooltipWidth as n, formatCompactValue as r, getPositiveValue as i, getSvgTooltipPosition as a, resolveChartColor as o, truncateChartLabel as s } from "./chartUtils.js";
import { useBarChartSize as c } from "./useChartSize.js";
import { getBarAxisLayout as l, useBarNavigation as u } from "./barChartUtils.js";
import { useMemo as d } from "react";
import { jsx as f, jsxs as p } from "react/jsx-runtime";
//#region src/components/charts/VerticalBarChart.tsx
var m = [
	1,
	.85,
	.7,
	.55,
	.45,
	.35,
	.25
], h = {
	top: 20,
	right: 8,
	bottom: 24,
	left: 40
};
function g({ data: g, onDatumActivate: _, height: v = 180, maxValue: y, valueFormatter: b, tooltipValueFormatter: x, labelFormatter: S, maxLabelLength: C, xLabelCount: w = 7, barGap: T = 6, minBarWidth: E = 4, "aria-label": D = "Vertical bar chart", className: O, ref: k, ...A }) {
	let { rootRef: j, size: M, viewBoxWidth: N } = c(k), P = u(g, _, A), { hoverIndex: F, setHoverIndex: I } = P, L = Math.max(h.top + h.bottom + 1, v), R = M?.height ?? L, z = d(() => g.map((e, t) => S?.(e.label, e, t) ?? e.label), [g, S]), B = d(() => z.map((e) => s(e, C)), [z, C]), { left: V, plotWidth: H, indices: U } = d(() => l(B, w, M?.width, h), [
		B,
		w,
		M?.width
	]), W = Math.max(1, R - h.top - h.bottom), G = y === void 0 ? Math.max(...g.map((e) => i(e.value)), 1) : Math.max(i(y), 1), K = Math.max(0, T), q = Math.max(1, E), J = g.length > 1 ? Math.max(0, (H - g.length * q) / Math.max(g.length - 1, 1)) : 0, Y = g.length > 1 ? Math.min(K, J) : 0, X = g.length > 0 ? Math.max(0, (H - Y * Math.max(g.length - 1, 0)) / g.length) : 0, Z = b ?? r, Q = x ?? ((e) => e.toLocaleString());
	return /* @__PURE__ */ p("svg", {
		ref: j,
		...A,
		width: "100%",
		height: M && L,
		viewBox: `0 0 ${N} ${R}`,
		className: e("select-none", O),
		...P.chartProps,
		"aria-label": D,
		children: [
			/* @__PURE__ */ f("text", {
				x: V - 6,
				y: h.top + 4,
				textAnchor: "end",
				fill: "var(--text-tertiary)",
				fontSize: 10,
				children: Z(G)
			}),
			/* @__PURE__ */ f("text", {
				x: V - 6,
				y: h.top + W,
				textAnchor: "end",
				dominantBaseline: "central",
				fill: "var(--text-tertiary)",
				fontSize: 10,
				children: "0"
			}),
			/* @__PURE__ */ f("line", {
				x1: V,
				y1: h.top + W,
				x2: V + H,
				y2: h.top + W,
				stroke: "var(--border)",
				strokeWidth: 1
			}),
			/* @__PURE__ */ f("line", {
				x1: V,
				y1: h.top + W / 2,
				x2: V + H,
				y2: h.top + W / 2,
				stroke: "var(--border)",
				strokeWidth: 1,
				strokeDasharray: "3 3",
				opacity: .5
			}),
			g.map((e, r) => {
				let s = V + r * (X + Y), c = t(i(e.value), 0, G) / G * W, l = h.top + W - c, u = F === r, d = z[r], g = B[r], _ = g !== d, v = Q(e.value);
				return /* @__PURE__ */ p("g", {
					...P.barProps(r),
					onMouseEnter: () => I(r),
					onMouseLeave: () => I(null),
					onPointerEnter: () => I(r),
					onPointerDown: () => I(r),
					onPointerLeave: () => I(null),
					onFocus: () => I(r),
					onBlur: () => I(null),
					"aria-label": `${d}: ${v}`,
					children: [
						/* @__PURE__ */ f("rect", {
							x: s,
							y: h.top,
							width: X,
							height: W,
							fill: "transparent"
						}),
						/* @__PURE__ */ f("rect", {
							x: s,
							y: l,
							width: X,
							height: c,
							fill: o(e.color),
							rx: 6,
							opacity: u ? 1 : m[r % m.length],
							style: { transition: "all 150ms" }
						}),
						U.has(r) && /* @__PURE__ */ p("text", {
							x: s + X / 2,
							y: R - 4,
							textAnchor: "middle",
							fill: "var(--text-tertiary)",
							fontSize: 10,
							children: [_ && /* @__PURE__ */ f("title", { children: d }), g]
						}),
						u && (() => {
							let e = a(s + X / 2, l, {
								boundsHeight: R,
								boundsWidth: N,
								height: 24,
								offset: 8,
								width: n([d, v], {
									maxWidth: 180,
									minWidth: 72
								})
							}), t = e.x + e.width / 2;
							return /* @__PURE__ */ p("g", {
								pointerEvents: "none",
								children: [/* @__PURE__ */ f("rect", {
									x: e.x,
									y: e.y,
									width: e.width,
									height: e.height,
									rx: 4,
									fill: "var(--bg-tooltip, var(--bg-tertiary))",
									stroke: "var(--border)",
									strokeWidth: 1
								}), /* @__PURE__ */ f("text", {
									x: t,
									y: e.y + 15,
									textAnchor: "middle",
									fill: "var(--text-primary)",
									fontSize: 10,
									fontWeight: 600,
									children: v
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
export { g as VerticalBarChart };
