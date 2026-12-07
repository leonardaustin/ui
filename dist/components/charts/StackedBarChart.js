import { cn as e } from "../../lib/cn.js";
import { estimateTooltipWidth as t, formatCompactValue as n, getSvgTooltipPosition as r } from "./chartUtils.js";
import { useBarChartSize as i } from "./useChartSize.js";
import { getBarAxisLayout as a, useBarNavigation as o } from "./barChartUtils.js";
import { useMemo as s } from "react";
import { Fragment as c, jsx as l, jsxs as u } from "react/jsx-runtime";
//#region src/components/charts/StackedBarChart.tsx
var d = {
	top: 20,
	right: 12,
	bottom: 30,
	left: 48
}, ee = 4;
function f(e) {
	let t = /^(\d{4})-(\d{2})-(\d{2})T(\d{2})/.exec(e);
	if (t) {
		let [, e, n, r, i] = t;
		return new Date(Date.UTC(Number(e), Number(n) - 1, Number(r), Number(i))).toLocaleString(void 0, {
			month: "short",
			day: "numeric",
			hour: "numeric",
			timeZone: "UTC"
		});
	}
	let n = /^(\d{4})-(\d{2})-(\d{2})/.exec(e);
	if (!n) return e;
	let [, r, i, a] = n;
	return new Date(Date.UTC(Number(r), Number(i) - 1, Number(a))).toLocaleDateString(void 0, {
		month: "short",
		day: "numeric",
		timeZone: "UTC"
	});
}
function p(e, t) {
	let n = e[t];
	if (typeof n == "number") return Number.isFinite(n) ? n : 0;
	if (typeof n == "string") {
		let e = Number(n);
		return Number.isFinite(e) ? e : 0;
	}
	return 0;
}
function m(e, t) {
	return t.reduce((t, n) => t + Math.max(0, p(e, n.key)), 0);
}
function h(e, t, n, r, i) {
	let a = Math.min(i, Math.max(0, n / 2), Math.max(0, r));
	return a <= 0 ? `M ${e} ${t} H ${e + n} V ${t + r} H ${e} Z` : [
		`M ${e} ${t + r}`,
		`V ${t + a}`,
		`Q ${e} ${t} ${e + a} ${t}`,
		`H ${e + n - a}`,
		`Q ${e + n} ${t} ${e + n} ${t + a}`,
		`V ${t + r}`,
		"Z"
	].join(" ");
}
function g({ data: g, onDatumActivate: _, segments: v, height: y = 220, "aria-label": b = "Stacked bar chart", tooltipRows: x, valueFormatter: S, tooltipValueFormatter: te, xLabelCount: C = 6, barGap: ne, minBarWidth: w = 1, className: T, ref: E, ...D }) {
	let { rootRef: O, size: k, viewBoxWidth: A } = i(E), j = o(g, _, D), { hoverIndex: M, setHoverIndex: N } = j, P = Math.max(d.top + d.bottom + 1, y), F = k?.height ?? P, I = s(() => g.map((e) => f(e.date)), [g]), { left: L, plotWidth: R, indices: z } = s(() => a(I, C, k?.width, d), [
		I,
		C,
		k?.width
	]), B = Math.max(1, F - d.top - d.bottom), V = g.reduce((e, t) => Math.max(e, m(t, v)), 1), H = Math.ceil(V / 2), U = H > 0 && H < V, W = ne ?? (g.length > 60 ? 2 : g.length > 30 ? 3 : 6), G = Math.max(1, w), K = g.length > 1 ? Math.max(0, (R - g.length * G) / Math.max(g.length - 1, 1)) : 0, q = g.length > 1 ? Math.min(Math.max(0, W), K) : 0, J = g.length > 0 ? (R - q * Math.max(g.length - 1, 0)) / g.length : 0, Y = M === null ? null : g[M], X = S ?? n, Z = te ?? ((e) => e.toLocaleString());
	function Q(e) {
		return L + e * (J + q);
	}
	function $(e) {
		return e / V * B;
	}
	return /* @__PURE__ */ u("svg", {
		ref: O,
		...D,
		width: "100%",
		height: k && P,
		viewBox: `0 0 ${A} ${F}`,
		className: e("select-none", T),
		...j.chartProps,
		"aria-label": b,
		children: [
			/* @__PURE__ */ l("text", {
				x: L - 8,
				y: d.top,
				textAnchor: "end",
				dominantBaseline: "central",
				fill: "var(--text-tertiary)",
				fontSize: 10,
				children: X(V)
			}),
			U && /* @__PURE__ */ l("text", {
				x: L - 8,
				y: d.top + B / 2,
				textAnchor: "end",
				dominantBaseline: "central",
				fill: "var(--text-tertiary)",
				fontSize: 10,
				children: X(H)
			}),
			/* @__PURE__ */ l("text", {
				x: L - 8,
				y: d.top + B,
				textAnchor: "end",
				dominantBaseline: "central",
				fill: "var(--text-tertiary)",
				fontSize: 10,
				children: "0"
			}),
			/* @__PURE__ */ l("line", {
				x1: L,
				y1: d.top + B,
				x2: L + R,
				y2: d.top + B,
				stroke: "var(--border)",
				strokeWidth: 1
			}),
			/* @__PURE__ */ l("line", {
				x1: L,
				y1: d.top + B / 2,
				x2: L + R,
				y2: d.top + B / 2,
				stroke: "var(--border)",
				strokeWidth: 1,
				strokeDasharray: "3 3",
				opacity: .5
			}),
			g.map((e, t) => {
				let n = Q(t), r = M === t, i = 0, a = v.map((t) => ({
					segment: t,
					value: Math.max(0, p(e, t.key))
				})).filter(({ value: e }) => e > 0);
				return /* @__PURE__ */ u("g", {
					...j.barProps(t),
					onMouseEnter: () => N(t),
					onMouseLeave: () => N(null),
					onPointerEnter: () => N(t),
					onPointerDown: () => N(t),
					onPointerLeave: () => N(null),
					onFocus: () => N(t),
					onBlur: () => N(null),
					"aria-label": `${I[t]}: ${Z(m(e, v))}`,
					children: [
						/* @__PURE__ */ l("rect", {
							x: n,
							y: d.top,
							width: J,
							height: B,
							fill: "transparent"
						}),
						a.map(({ segment: e, value: t }, o) => {
							let s = $(t), c = d.top + B - i - s, u = o === a.length - 1;
							return i += s, u ? /* @__PURE__ */ l("path", {
								d: h(n, c, J, s, ee),
								fill: e.color,
								opacity: r ? 1 : e.opacity ?? .9
							}, e.key) : /* @__PURE__ */ l("rect", {
								x: n,
								y: c,
								width: J,
								height: s,
								fill: e.color,
								opacity: r ? 1 : e.opacity ?? .9
							}, e.key);
						}),
						z.has(t) && /* @__PURE__ */ l("text", {
							x: n + J / 2,
							y: F - 5,
							textAnchor: "middle",
							fill: "var(--text-tertiary)",
							fontSize: 10,
							children: I[t]
						})
					]
				}, `${e.date}-${t}`);
			}),
			Y && M !== null && /* @__PURE__ */ l("g", {
				pointerEvents: "none",
				children: (() => {
					let e = Q(M) + J / 2, n = x?.(Y) ?? v.map((e) => ({
						color: e.color,
						label: e.label,
						value: p(Y, e.key)
					})), i = m(Y, v), a = r(e, d.top + B - $(i), {
						boundsHeight: F,
						boundsWidth: A,
						height: 28 + n.length * 15,
						offset: 8,
						width: t([f(Y.date), ...n.map((e) => `${e.label} ${Z(e.value)}`)], {
							maxWidth: 240,
							minWidth: 150
						})
					}), o = a.x + 10, s = a.x + a.width - 10;
					return /* @__PURE__ */ u(c, { children: [
						/* @__PURE__ */ l("line", {
							x1: e,
							y1: d.top,
							x2: e,
							y2: d.top + B,
							stroke: "var(--border-strong)",
							strokeWidth: 1,
							strokeDasharray: "3 3"
						}),
						/* @__PURE__ */ l("rect", {
							x: a.x,
							y: a.y,
							width: a.width,
							height: a.height,
							rx: 4,
							fill: "var(--bg-tooltip, var(--bg-tertiary))",
							stroke: "var(--border)",
							strokeWidth: 1
						}),
						/* @__PURE__ */ l("text", {
							x: o,
							y: a.y + 14,
							fill: "var(--text-primary)",
							fontSize: 10,
							fontWeight: 600,
							children: f(Y.date)
						}),
						n.map((e, t) => {
							let n = a.y + 30 + t * 15;
							return /* @__PURE__ */ u("g", { children: [
								e.color && /* @__PURE__ */ l("rect", {
									x: o,
									y: n - 6,
									width: 6,
									height: 6,
									rx: 1,
									fill: e.color
								}),
								/* @__PURE__ */ l("text", {
									x: e.color ? o + 12 : o,
									y: n,
									fill: "var(--text-secondary)",
									fontSize: 10,
									children: e.label
								}),
								/* @__PURE__ */ l("text", {
									x: s,
									y: n,
									textAnchor: "end",
									fill: "var(--text-primary)",
									fontSize: 10,
									fontWeight: 600,
									children: Z(e.value)
								})
							] }, e.label);
						})
					] });
				})()
			})
		]
	});
}
//#endregion
export { g as StackedBarChart };
