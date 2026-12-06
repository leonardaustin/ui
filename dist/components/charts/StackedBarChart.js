import { cn as e } from "../../lib/cn.js";
import { estimateTooltipWidth as t, formatCompactValue as n, getSvgTooltipPosition as r } from "./chartUtils.js";
import { useBarChartSize as i } from "./useChartSize.js";
import { getBarActivationProps as a, getBarAxisLayout as o } from "./barChartUtils.js";
import { useMemo as s, useState as c } from "react";
import { Fragment as l, jsx as u, jsxs as d } from "react/jsx-runtime";
//#region src/components/charts/StackedBarChart.tsx
var f = {
	top: 20,
	right: 12,
	bottom: 30,
	left: 48
}, p = 4;
function m(e) {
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
function h(e, t) {
	let n = e[t];
	if (typeof n == "number") return Number.isFinite(n) ? n : 0;
	if (typeof n == "string") {
		let e = Number(n);
		return Number.isFinite(e) ? e : 0;
	}
	return 0;
}
function g(e, t) {
	return t.reduce((t, n) => t + Math.max(0, h(e, n.key)), 0);
}
function ee(e, t, n, r, i) {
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
function _({ data: _, onDatumActivate: v, segments: y, height: b = 220, "aria-label": x = "Stacked bar chart", tooltipRows: S, valueFormatter: te, tooltipValueFormatter: ne, xLabelCount: C = 6, barGap: w, minBarWidth: T = 1, className: E, ref: D, ...O }) {
	let { rootRef: k, size: A, viewBoxWidth: j } = i(D), [M, N] = c(null), P = Math.max(f.top + f.bottom + 1, b), F = A?.height ?? P, I = s(() => _.map((e) => m(e.date)), [_]), { left: L, plotWidth: R, indices: z } = s(() => o(I, C, A?.width, f), [
		I,
		C,
		A?.width
	]), B = Math.max(1, F - f.top - f.bottom), V = _.reduce((e, t) => Math.max(e, g(t, y)), 1), H = Math.ceil(V / 2), U = H > 0 && H < V, W = w ?? (_.length > 60 ? 2 : _.length > 30 ? 3 : 6), G = Math.max(1, T), K = _.length > 1 ? Math.max(0, (R - _.length * G) / Math.max(_.length - 1, 1)) : 0, q = _.length > 1 ? Math.min(Math.max(0, W), K) : 0, J = _.length > 0 ? (R - q * Math.max(_.length - 1, 0)) / _.length : 0, Y = M === null ? null : _[M], X = te ?? n, Z = ne ?? ((e) => e.toLocaleString());
	function Q(e) {
		return L + e * (J + q);
	}
	function $(e) {
		return e / V * B;
	}
	return /* @__PURE__ */ d("svg", {
		ref: k,
		...O,
		width: "100%",
		height: A && P,
		viewBox: `0 0 ${j} ${F}`,
		className: e("select-none", E),
		role: v ? "group" : "img",
		"aria-label": x,
		children: [
			/* @__PURE__ */ u("text", {
				x: L - 8,
				y: f.top,
				textAnchor: "end",
				dominantBaseline: "central",
				fill: "var(--text-tertiary)",
				fontSize: 10,
				children: X(V)
			}),
			U && /* @__PURE__ */ u("text", {
				x: L - 8,
				y: f.top + B / 2,
				textAnchor: "end",
				dominantBaseline: "central",
				fill: "var(--text-tertiary)",
				fontSize: 10,
				children: X(H)
			}),
			/* @__PURE__ */ u("text", {
				x: L - 8,
				y: f.top + B,
				textAnchor: "end",
				dominantBaseline: "central",
				fill: "var(--text-tertiary)",
				fontSize: 10,
				children: "0"
			}),
			/* @__PURE__ */ u("line", {
				x1: L,
				y1: f.top + B,
				x2: L + R,
				y2: f.top + B,
				stroke: "var(--border)",
				strokeWidth: 1
			}),
			/* @__PURE__ */ u("line", {
				x1: L,
				y1: f.top + B / 2,
				x2: L + R,
				y2: f.top + B / 2,
				stroke: "var(--border)",
				strokeWidth: 1,
				strokeDasharray: "3 3",
				opacity: .5
			}),
			_.map((e, t) => {
				let n = Q(t), r = M === t, i = 0, o = y.map((t) => ({
					segment: t,
					value: Math.max(0, h(e, t.key))
				})).filter(({ value: e }) => e > 0);
				return /* @__PURE__ */ d("g", {
					...a(v, e, t),
					onMouseEnter: () => N(t),
					onMouseLeave: () => N(null),
					onPointerEnter: () => N(t),
					onPointerDown: () => N(t),
					onPointerLeave: () => N(null),
					onFocus: () => N(t),
					onBlur: () => N(null),
					tabIndex: 0,
					role: "button",
					"aria-label": `${I[t]}: ${Z(g(e, y))}`,
					children: [
						/* @__PURE__ */ u("rect", {
							x: n,
							y: f.top,
							width: J,
							height: B,
							fill: "transparent"
						}),
						o.map(({ segment: e, value: t }, a) => {
							let s = $(t), c = f.top + B - i - s, l = a === o.length - 1;
							return i += s, l ? /* @__PURE__ */ u("path", {
								d: ee(n, c, J, s, p),
								fill: e.color,
								opacity: r ? 1 : e.opacity ?? .9
							}, e.key) : /* @__PURE__ */ u("rect", {
								x: n,
								y: c,
								width: J,
								height: s,
								fill: e.color,
								opacity: r ? 1 : e.opacity ?? .9
							}, e.key);
						}),
						z.has(t) && /* @__PURE__ */ u("text", {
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
			Y && M !== null && /* @__PURE__ */ u("g", {
				pointerEvents: "none",
				children: (() => {
					let e = Q(M) + J / 2, n = S?.(Y) ?? y.map((e) => ({
						color: e.color,
						label: e.label,
						value: h(Y, e.key)
					})), i = g(Y, y), a = r(e, f.top + B - $(i), {
						boundsHeight: F,
						boundsWidth: j,
						height: 28 + n.length * 15,
						offset: 8,
						width: t([m(Y.date), ...n.map((e) => `${e.label} ${Z(e.value)}`)], {
							maxWidth: 240,
							minWidth: 150
						})
					}), o = a.x + 10, s = a.x + a.width - 10;
					return /* @__PURE__ */ d(l, { children: [
						/* @__PURE__ */ u("line", {
							x1: e,
							y1: f.top,
							x2: e,
							y2: f.top + B,
							stroke: "var(--border-strong)",
							strokeWidth: 1,
							strokeDasharray: "3 3"
						}),
						/* @__PURE__ */ u("rect", {
							x: a.x,
							y: a.y,
							width: a.width,
							height: a.height,
							rx: 4,
							fill: "var(--bg-tooltip, var(--bg-tertiary))",
							stroke: "var(--border)",
							strokeWidth: 1
						}),
						/* @__PURE__ */ u("text", {
							x: o,
							y: a.y + 14,
							fill: "var(--text-primary)",
							fontSize: 10,
							fontWeight: 600,
							children: m(Y.date)
						}),
						n.map((e, t) => {
							let n = a.y + 30 + t * 15;
							return /* @__PURE__ */ d("g", { children: [
								e.color && /* @__PURE__ */ u("rect", {
									x: o,
									y: n - 6,
									width: 6,
									height: 6,
									rx: 1,
									fill: e.color
								}),
								/* @__PURE__ */ u("text", {
									x: e.color ? o + 12 : o,
									y: n,
									fill: "var(--text-secondary)",
									fontSize: 10,
									children: e.label
								}),
								/* @__PURE__ */ u("text", {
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
export { _ as StackedBarChart };
