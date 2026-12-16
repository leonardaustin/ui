import { cn as e } from "../../lib/cn.js";
import { estimateTooltipWidth as t, formatCompactValue as n, getSvgTooltipPosition as r, resolveChartColor as i } from "./chartUtils.js";
import { useBarChartSize as a } from "./useChartSize.js";
import { getBarAxisLayout as o, useBarNavigation as s } from "./barChartUtils.js";
import { useChartLegend as c } from "./legend.js";
import { useMemo as l } from "react";
import { Fragment as u, jsx as d, jsxs as f } from "react/jsx-runtime";
//#region src/components/charts/StackedBarChart.tsx
var p = {
	top: 20,
	right: 12,
	bottom: 30,
	left: 48
}, m = 4;
function h(e) {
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
function g(e, t) {
	let n = e[t];
	if (typeof n == "number") return Number.isFinite(n) ? n : 0;
	if (typeof n == "string") {
		let e = Number(n);
		return Number.isFinite(e) ? e : 0;
	}
	return 0;
}
function _(e, t) {
	return t.reduce((t, n) => t + Math.max(0, g(e, n.key)), 0);
}
function v(e, t, n, r, i) {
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
function y({ data: y, onDatumActivate: b, segments: x, height: S = 220, "aria-label": C = "Stacked bar chart", tooltipRows: w, valueFormatter: ee, tooltipValueFormatter: te, xLabelCount: T = 6, barGap: E, minBarWidth: D = 1, className: ne, ref: O, ...k }) {
	let A = c(), j = x.filter((e) => !A?.hidden.has(e.key)), { rootRef: M, size: N, viewBoxWidth: P } = a(O), F = s(y, b, k), { hoverIndex: I, setHoverIndex: L } = F, R = Math.max(p.top + p.bottom + 1, S), z = N?.height ?? R, B = l(() => y.map((e) => h(e.date)), [y]), { left: V, plotWidth: H, indices: U } = l(() => o(B, T, N?.width, p), [
		B,
		T,
		N?.width
	]), W = Math.max(1, z - p.top - p.bottom), G = y.reduce((e, t) => Math.max(e, _(t, A?.preserveDomain ? x : j)), 1), K = Math.ceil(G / 2), re = K > 0 && K < G, ie = E ?? (y.length > 60 ? 2 : y.length > 30 ? 3 : 6), ae = Math.max(1, D), oe = y.length > 1 ? Math.max(0, (H - y.length * ae) / Math.max(y.length - 1, 1)) : 0, q = y.length > 1 ? Math.min(Math.max(0, ie), oe) : 0, J = y.length > 0 ? (H - q * Math.max(y.length - 1, 0)) / y.length : 0, Y = I === null ? null : y[I], X = ee ?? n, Z = te ?? ((e) => e.toLocaleString());
	function Q(e) {
		return V + e * (J + q);
	}
	function $(e) {
		return e / G * W;
	}
	return /* @__PURE__ */ f("svg", {
		ref: M,
		...k,
		width: "100%",
		height: N && R,
		viewBox: `0 0 ${P} ${z}`,
		className: e("select-none", ne),
		...F.chartProps,
		"aria-label": C,
		children: [
			/* @__PURE__ */ d("text", {
				x: V - 8,
				y: p.top,
				textAnchor: "end",
				dominantBaseline: "central",
				fill: "var(--text-tertiary)",
				fontSize: 10,
				children: X(G)
			}),
			re && /* @__PURE__ */ d("text", {
				x: V - 8,
				y: p.top + W / 2,
				textAnchor: "end",
				dominantBaseline: "central",
				fill: "var(--text-tertiary)",
				fontSize: 10,
				children: X(K)
			}),
			/* @__PURE__ */ d("text", {
				x: V - 8,
				y: p.top + W,
				textAnchor: "end",
				dominantBaseline: "central",
				fill: "var(--text-tertiary)",
				fontSize: 10,
				children: "0"
			}),
			/* @__PURE__ */ d("line", {
				x1: V,
				y1: p.top + W,
				x2: V + H,
				y2: p.top + W,
				stroke: "var(--border)",
				strokeWidth: 1
			}),
			/* @__PURE__ */ d("line", {
				x1: V,
				y1: p.top + W / 2,
				x2: V + H,
				y2: p.top + W / 2,
				stroke: "var(--border)",
				strokeWidth: 1,
				strokeDasharray: "3 3",
				opacity: .5
			}),
			y.map((e, t) => {
				let n = Q(t), r = I === t, a = 0, o = j.map((t) => ({
					segment: t,
					value: Math.max(0, g(e, t.key))
				})).filter(({ value: e }) => e > 0);
				return /* @__PURE__ */ f("g", {
					...F.barProps(t),
					onMouseEnter: () => L(t),
					onMouseLeave: () => L(null),
					onPointerEnter: () => L(t),
					onPointerDown: () => L(t),
					onPointerLeave: () => L(null),
					onFocus: () => L(t),
					onBlur: () => L(null),
					"aria-label": `${B[t]}: ${Z(_(e, j))}`,
					children: [
						/* @__PURE__ */ d("rect", {
							x: n,
							y: p.top,
							width: J,
							height: W,
							fill: "transparent"
						}),
						o.map(({ segment: e, value: t }, s) => {
							let c = $(t), l = p.top + W - a - c, u = s === o.length - 1;
							a += c;
							let f = {
								...A?.markProps(e.key),
								fill: i(e.color),
								className: "transition-opacity duration-[100ms]",
								opacity: A?.dimmed(e.key) ? .15 : r ? 1 : e.opacity ?? .9
							};
							return u ? /* @__PURE__ */ d("path", {
								d: v(n, l, J, c, m),
								...f
							}, e.key) : /* @__PURE__ */ d("rect", {
								x: n,
								y: l,
								width: J,
								height: c,
								...f
							}, e.key);
						}),
						U.has(t) && /* @__PURE__ */ d("text", {
							x: n + J / 2,
							y: z - 5,
							textAnchor: "middle",
							fill: "var(--text-tertiary)",
							fontSize: 10,
							children: B[t]
						})
					]
				}, `${e.date}-${t}`);
			}),
			Y && I !== null && /* @__PURE__ */ d("g", {
				pointerEvents: "none",
				children: (() => {
					let e = Q(I) + J / 2, n = w?.(Y, j) ?? j.map((e) => ({
						color: i(e.color),
						label: e.label,
						value: g(Y, e.key)
					})), a = _(Y, j), o = r(e, p.top + W - $(a), {
						boundsHeight: z,
						boundsWidth: P,
						height: 28 + n.length * 15,
						offset: 8,
						width: t([h(Y.date), ...n.map((e) => `${e.label} ${Z(e.value)}`)], {
							maxWidth: 240,
							minWidth: 150
						})
					}), s = o.x + 10, c = o.x + o.width - 10;
					return /* @__PURE__ */ f(u, { children: [
						/* @__PURE__ */ d("line", {
							x1: e,
							y1: p.top,
							x2: e,
							y2: p.top + W,
							stroke: "var(--border-strong)",
							strokeWidth: 1,
							strokeDasharray: "3 3"
						}),
						/* @__PURE__ */ d("rect", {
							x: o.x,
							y: o.y,
							width: o.width,
							height: o.height,
							rx: 4,
							fill: "var(--bg-tooltip, var(--bg-tertiary))",
							stroke: "var(--border)",
							strokeWidth: 1
						}),
						/* @__PURE__ */ d("text", {
							x: s,
							y: o.y + 14,
							fill: "var(--text-primary)",
							fontSize: 10,
							fontWeight: 600,
							children: h(Y.date)
						}),
						n.map((e, t) => {
							let n = o.y + 30 + t * 15;
							return /* @__PURE__ */ f("g", { children: [
								e.color && /* @__PURE__ */ d("rect", {
									x: s,
									y: n - 6,
									width: 6,
									height: 6,
									rx: 1,
									fill: e.color
								}),
								/* @__PURE__ */ d("text", {
									x: e.color ? s + 12 : s,
									y: n,
									fill: "var(--text-secondary)",
									fontSize: 10,
									children: e.label
								}),
								/* @__PURE__ */ d("text", {
									x: c,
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
export { y as StackedBarChart };
