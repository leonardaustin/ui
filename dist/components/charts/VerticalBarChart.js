import { cn as e } from "../../lib/cn.js";
import { clamp as t } from "../../lib/math.js";
import { estimateTooltipWidth as n, formatCompactValue as r, getPositiveValue as i, getSvgTooltipPosition as a, resolveChartColor as o, truncateChartLabel as s } from "./chartUtils.js";
import { useBarChartSize as c } from "./useChartSize.js";
import { getBarActivationProps as l, getBarAxisLayout as u } from "./barChartUtils.js";
import { useMemo as d, useState as f } from "react";
import { jsx as p, jsxs as m } from "react/jsx-runtime";
//#region src/components/charts/VerticalBarChart.tsx
var h = [
	1,
	.85,
	.7,
	.55,
	.45,
	.35,
	.25
], g = {
	top: 20,
	right: 8,
	bottom: 24,
	left: 40
};
function _({ data: _, onDatumActivate: v, height: y = 180, maxValue: b, valueFormatter: x, tooltipValueFormatter: S, labelFormatter: C, maxLabelLength: w, xLabelCount: T = 7, barGap: E = 6, minBarWidth: D = 4, "aria-label": O = "Vertical bar chart", className: k, ref: A, ...j }) {
	let { rootRef: M, size: N, viewBoxWidth: P } = c(A), [F, I] = f(null), L = Math.max(g.top + g.bottom + 1, y), R = N?.height ?? L, z = d(() => _.map((e, t) => C?.(e.label, e, t) ?? e.label), [_, C]), B = d(() => z.map((e) => s(e, w)), [z, w]), { left: V, plotWidth: H, indices: U } = d(() => u(B, T, N?.width, g), [
		B,
		T,
		N?.width
	]), W = Math.max(1, R - g.top - g.bottom), G = b === void 0 ? Math.max(..._.map((e) => i(e.value)), 1) : Math.max(i(b), 1), K = Math.max(0, E), q = Math.max(1, D), J = _.length > 1 ? Math.max(0, (H - _.length * q) / Math.max(_.length - 1, 1)) : 0, Y = _.length > 1 ? Math.min(K, J) : 0, X = _.length > 0 ? Math.max(0, (H - Y * Math.max(_.length - 1, 0)) / _.length) : 0, Z = x ?? r, Q = S ?? ((e) => e.toLocaleString());
	return /* @__PURE__ */ m("svg", {
		ref: M,
		...j,
		width: "100%",
		height: N && L,
		viewBox: `0 0 ${P} ${R}`,
		className: e("select-none", k),
		role: v ? "group" : "img",
		"aria-label": O,
		children: [
			/* @__PURE__ */ p("text", {
				x: V - 6,
				y: g.top + 4,
				textAnchor: "end",
				fill: "var(--text-tertiary)",
				fontSize: 10,
				children: Z(G)
			}),
			/* @__PURE__ */ p("text", {
				x: V - 6,
				y: g.top + W,
				textAnchor: "end",
				dominantBaseline: "central",
				fill: "var(--text-tertiary)",
				fontSize: 10,
				children: "0"
			}),
			/* @__PURE__ */ p("line", {
				x1: V,
				y1: g.top + W,
				x2: V + H,
				y2: g.top + W,
				stroke: "var(--border)",
				strokeWidth: 1
			}),
			/* @__PURE__ */ p("line", {
				x1: V,
				y1: g.top + W / 2,
				x2: V + H,
				y2: g.top + W / 2,
				stroke: "var(--border)",
				strokeWidth: 1,
				strokeDasharray: "3 3",
				opacity: .5
			}),
			_.map((e, r) => {
				let s = V + r * (X + Y), c = t(i(e.value), 0, G) / G * W, u = g.top + W - c, d = F === r, f = z[r], _ = B[r], y = _ !== f, b = Q(e.value);
				return /* @__PURE__ */ m("g", {
					...l(v, e, r),
					onMouseEnter: () => I(r),
					onMouseLeave: () => I(null),
					onPointerEnter: () => I(r),
					onPointerDown: () => I(r),
					onPointerLeave: () => I(null),
					onFocus: () => I(r),
					onBlur: () => I(null),
					tabIndex: 0,
					role: "button",
					"aria-label": `${f}: ${b}`,
					children: [
						/* @__PURE__ */ p("rect", {
							x: s,
							y: g.top,
							width: X,
							height: W,
							fill: "transparent"
						}),
						/* @__PURE__ */ p("rect", {
							x: s,
							y: u,
							width: X,
							height: c,
							fill: o(e.color),
							rx: 6,
							opacity: d ? 1 : h[r % h.length],
							style: { transition: "all 150ms" }
						}),
						U.has(r) && /* @__PURE__ */ m("text", {
							x: s + X / 2,
							y: R - 4,
							textAnchor: "middle",
							fill: "var(--text-tertiary)",
							fontSize: 10,
							children: [y && /* @__PURE__ */ p("title", { children: f }), _]
						}),
						d && (() => {
							let e = a(s + X / 2, u, {
								boundsHeight: R,
								boundsWidth: P,
								height: 24,
								offset: 8,
								width: n([f, b], {
									maxWidth: 180,
									minWidth: 72
								})
							}), t = e.x + e.width / 2;
							return /* @__PURE__ */ m("g", {
								pointerEvents: "none",
								children: [/* @__PURE__ */ p("rect", {
									x: e.x,
									y: e.y,
									width: e.width,
									height: e.height,
									rx: 4,
									fill: "var(--bg-tooltip, var(--bg-tertiary))",
									stroke: "var(--border)",
									strokeWidth: 1
								}), /* @__PURE__ */ p("text", {
									x: t,
									y: e.y + 15,
									textAnchor: "middle",
									fill: "var(--text-primary)",
									fontSize: 10,
									fontWeight: 600,
									children: b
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
export { _ as VerticalBarChart };
