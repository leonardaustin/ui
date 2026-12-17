import { cn as e } from "../../lib/cn.js";
import { useClassNameWarning as t } from "../../lib/dev.js";
import { resolveChartColor as ee } from "../../lib/seriesColors.js";
import { svgState as n } from "./ChartState.js";
import { clamp as r } from "../../lib/math.js";
import { checkChartName as i, checkChartTone as a, estimateTooltipWidth as o, formatCompactValue as s, getPositiveValue as c, getSvgTooltipPosition as l, truncateChartLabel as u } from "./chartUtils.js";
import { useBarChartSize as d } from "./useChartSize.js";
import { getBarAxisLayout as f, useBarNavigation as p } from "./barChartUtils.js";
import { useMemo as m } from "react";
import { jsx as h, jsxs as g } from "react/jsx-runtime";
//#region src/components/charts/VerticalBarChart.tsx
var _ = [
	1,
	.85,
	.7,
	.55,
	.45,
	.35,
	.25
], v = {
	top: 20,
	right: 8,
	bottom: 24,
	left: 40
};
function y({ loading: y, emptyMessage: b, tone: x, data: S, onDatumActivate: C, height: w = 180, maxValue: T, valueFormatter: E, tooltipValueFormatter: D, labelFormatter: O, maxLabelLength: k, xLabelCount: A = 7, barGap: j = 6, minBarWidth: M = 4, "aria-label": N, className: P, ref: F, ...I }) {
	t("VerticalBarChart", P), i("VerticalBarChart", N), a("VerticalBarChart", x);
	let { rootRef: L, size: R, viewBoxWidth: z } = d(F), B = p(S, C, I), { hoverIndex: V, setHoverIndex: H } = B, U = Math.max(v.top + v.bottom + 1, w), W = R?.height ?? U, G = m(() => S.map((e, t) => O?.(e.label, e, t) ?? e.label), [S, O]), K = m(() => G.map((e) => u(e, k)), [G, k]), { left: q, plotWidth: J, indices: Y } = m(() => f(K, A, R?.width, v), [
		K,
		A,
		R?.width
	]), X = Math.max(1, W - v.top - v.bottom), Z = T === void 0 ? Math.max(...S.map((e) => c(e.value)), 1) : Math.max(c(T), 1), te = Math.max(0, j), ne = Math.max(1, M), re = S.length > 1 ? Math.max(0, (J - S.length * ne) / Math.max(S.length - 1, 1)) : 0, Q = S.length > 1 ? Math.min(te, re) : 0, $ = S.length > 0 ? Math.max(0, (J - Q * Math.max(S.length - 1, 0)) / S.length) : 0, ie = E ?? s, ae = D ?? ((e) => e.toLocaleString());
	return y || !S.length ? n({
		loading: y,
		emptyMessage: b
	}, N, U, /* @__PURE__ */ h("svg", {
		...I,
		ref: L,
		className: P
	})) : /* @__PURE__ */ g("svg", {
		ref: L,
		...I,
		width: "100%",
		height: R && U,
		viewBox: `0 0 ${z} ${W}`,
		className: e("select-none", P),
		...B.chartProps,
		"aria-label": N,
		children: [
			/* @__PURE__ */ h("text", {
				x: q - 6,
				y: v.top + 4,
				textAnchor: "end",
				fill: "var(--text-tertiary)",
				fontSize: 10,
				children: ie(Z)
			}),
			/* @__PURE__ */ h("text", {
				x: q - 6,
				y: v.top + X,
				textAnchor: "end",
				dominantBaseline: "central",
				fill: "var(--text-tertiary)",
				fontSize: 10,
				children: "0"
			}),
			/* @__PURE__ */ h("line", {
				x1: q,
				y1: v.top + X,
				x2: q + J,
				y2: v.top + X,
				stroke: "var(--border)",
				strokeWidth: 1
			}),
			/* @__PURE__ */ h("line", {
				x1: q,
				y1: v.top + X / 2,
				x2: q + J,
				y2: v.top + X / 2,
				stroke: "var(--border)",
				strokeWidth: 1,
				strokeDasharray: "3 3",
				opacity: .5
			}),
			S.map((e, t) => {
				let n = q + t * ($ + Q), i = r(c(e.value), 0, Z) / Z * X, a = v.top + X - i, s = V === t, u = G[t], d = K[t], f = d !== u, p = ae(e.value), m = ee({ tone: e.tone ?? x });
				return /* @__PURE__ */ g("g", {
					...B.barProps(t),
					onMouseEnter: () => H(t),
					onMouseLeave: () => H(null),
					onPointerEnter: () => H(t),
					onPointerDown: () => H(t),
					onPointerLeave: () => H(null),
					onFocus: () => H(t),
					onBlur: () => H(null),
					"aria-label": `${u}: ${p}`,
					children: [
						/* @__PURE__ */ h("rect", {
							x: n,
							y: v.top,
							width: $,
							height: X,
							fill: "transparent"
						}),
						/* @__PURE__ */ h("rect", {
							x: n,
							y: a,
							width: $,
							height: i,
							fill: m,
							rx: 6,
							opacity: s ? 1 : _[t % _.length],
							style: { transition: "all 150ms" }
						}),
						Y.has(t) && /* @__PURE__ */ g("text", {
							x: n + $ / 2,
							y: W - 4,
							textAnchor: "middle",
							fill: "var(--text-tertiary)",
							fontSize: 10,
							children: [f && /* @__PURE__ */ h("title", { children: u }), d]
						}),
						s && (() => {
							let e = l(n + $ / 2, a, {
								boundsHeight: W,
								boundsWidth: z,
								height: 24,
								offset: 8,
								width: o([u, p], {
									maxWidth: 180,
									minWidth: 72
								})
							}), t = e.x + e.width / 2;
							return /* @__PURE__ */ g("g", {
								pointerEvents: "none",
								children: [/* @__PURE__ */ h("rect", {
									x: e.x,
									y: e.y,
									width: e.width,
									height: e.height,
									rx: 4,
									fill: "var(--bg-tooltip, var(--bg-tertiary))",
									stroke: m,
									strokeWidth: 1
								}), /* @__PURE__ */ h("text", {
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
export { y as VerticalBarChart };
