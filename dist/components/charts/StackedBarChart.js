import { cn as e } from "../../lib/cn.js";
import { useClassNameWarning as t } from "../../lib/dev.js";
import { resolveChartColor as n } from "../../lib/seriesColors.js";
import { ValueGrid as r } from "./ChartGrid.js";
import { svgState as i } from "./ChartState.js";
import { checkChartName as a, estimateTooltipWidth as o, formatCompactValue as s, getSvgTooltipPosition as c } from "./chartUtils.js";
import { useBarChartSize as l } from "./useChartSize.js";
import { getBarAxisLayout as u, useBarNavigation as d } from "./barChartUtils.js";
import { BarGradient as f } from "./BarGradient.js";
import { useChartLegend as ee } from "./legend.js";
import { useId as te, useMemo as p } from "react";
import { Fragment as ne, jsx as m, jsxs as h } from "react/jsx-runtime";
//#region src/components/charts/StackedBarChart.tsx
var g = {
	top: 20,
	right: 12,
	bottom: 30,
	left: 48
}, re = 4;
function _(e) {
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
function v(e, t) {
	let n = e[t];
	if (typeof n == "number") return Number.isFinite(n) ? n : 0;
	if (typeof n == "string") {
		let e = Number(n);
		return Number.isFinite(e) ? e : 0;
	}
	return 0;
}
function y(e, t) {
	return t.reduce((t, n) => t + Math.max(0, v(e, n.key)), 0);
}
function ie(e, t, n, r, i) {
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
function b({ gridLines: b, fillStyle: x = "solid", loading: S, emptyMessage: ae, data: C, onDatumActivate: oe, segments: w, height: se = 220, "aria-label": T, tooltipRows: ce, valueFormatter: le, tooltipValueFormatter: ue, xLabelCount: E = 6, barGap: de, minBarWidth: fe = 1, className: D, ref: pe, ...O }) {
	t("StackedBarChart", D), a("StackedBarChart", T);
	let k = ee(), A = w.map((e, t) => ({
		...e,
		color: k?.byKey.get(e.key)?.color ?? n(e, t)
	})).filter((e) => !k?.hidden.has(e.key)), j = te(), { rootRef: M, size: N, viewBoxWidth: P } = l(pe), F = d(C, oe, O), { hoverIndex: I, setHoverIndex: L } = F, R = Math.max(g.top + g.bottom + 1, se), z = N?.height ?? R, B = p(() => C.map((e) => _(e.date)), [C]), { left: V, plotWidth: H, indices: U } = p(() => u(B, E, N?.width, g), [
		B,
		E,
		N?.width
	]), W = Math.max(1, z - g.top - g.bottom), G = C.reduce((e, t) => Math.max(e, y(t, k?.preserveDomain ? w : A)), 1), K = Math.ceil(G / 2), me = K > 0 && K < G, he = de ?? (C.length > 60 ? 2 : C.length > 30 ? 3 : 6), ge = Math.max(1, fe), _e = C.length > 1 ? Math.max(0, (H - C.length * ge) / Math.max(C.length - 1, 1)) : 0, q = C.length > 1 ? Math.min(Math.max(0, he), _e) : 0, J = C.length > 0 ? (H - q * Math.max(C.length - 1, 0)) / C.length : 0, Y = I === null ? null : C[I], X = le ?? s, Z = ue ?? ((e) => e.toLocaleString());
	function Q(e) {
		return V + e * (J + q);
	}
	function $(e) {
		return e / G * W;
	}
	return S || !C.length || !A.length ? i({
		loading: S,
		emptyMessage: ae
	}, T, R, /* @__PURE__ */ m("svg", {
		...O,
		ref: M,
		className: D
	})) : /* @__PURE__ */ h("svg", {
		ref: M,
		...O,
		width: "100%",
		height: N && R,
		viewBox: `0 0 ${P} ${z}`,
		className: e("select-none", D),
		...F.chartProps,
		"aria-label": T,
		children: [
			x === "gradient" && /* @__PURE__ */ m("defs", { children: A.map(({ key: e, color: t }, n) => /* @__PURE__ */ m(f, {
				color: t,
				id: `${j}-${n}`
			}, e)) }),
			/* @__PURE__ */ m("text", {
				x: V - 8,
				y: g.top,
				textAnchor: "end",
				dominantBaseline: "central",
				fill: "var(--text-tertiary)",
				fontSize: 10,
				children: X(G)
			}),
			b === void 0 && me && /* @__PURE__ */ m("text", {
				x: V - 8,
				y: g.top + W / 2,
				textAnchor: "end",
				dominantBaseline: "central",
				fill: "var(--text-tertiary)",
				fontSize: 10,
				children: X(K)
			}),
			/* @__PURE__ */ m("text", {
				x: V - 8,
				y: g.top + W,
				textAnchor: "end",
				dominantBaseline: "central",
				fill: "var(--text-tertiary)",
				fontSize: 10,
				children: "0"
			}),
			/* @__PURE__ */ m("line", {
				x1: V,
				y1: g.top + W,
				x2: V + H,
				y2: g.top + W,
				stroke: "var(--border)",
				strokeWidth: 1
			}),
			/* @__PURE__ */ m(r, {
				gridLines: b,
				left: V,
				right: V + H,
				top: g.top,
				bottom: g.top + W,
				max: G,
				format: X,
				x: Array.from(U, (e) => Q(e) + J / 2)
			}),
			C.map((e, t) => {
				let n = Q(t), r = I === t, i = 0, a = A.map((t, n) => ({
					index: n,
					segment: t,
					value: Math.max(0, v(e, t.key))
				})).filter(({ value: e }) => e > 0);
				return /* @__PURE__ */ h("g", {
					...F.barProps(t),
					onMouseEnter: () => L(t),
					onMouseLeave: () => L(null),
					onPointerEnter: () => L(t),
					onPointerDown: () => L(t),
					onPointerLeave: () => L(null),
					onFocus: () => L(t),
					onBlur: () => L(null),
					"aria-label": `${B[t]}: ${Z(y(e, A))}`,
					children: [
						/* @__PURE__ */ m("rect", {
							x: n,
							y: g.top,
							width: J,
							height: W,
							fill: "transparent"
						}),
						a.map(({ index: e, segment: t, value: o }, s) => {
							let c = $(o), l = g.top + W - i - c, u = s === a.length - 1;
							i += c;
							let d = {
								...k?.markProps(t.key),
								fill: x === "gradient" && !r ? `url(#${j}-${e})` : t.color,
								className: "transition-opacity duration-[100ms]",
								opacity: k?.dimmed(t.key) ? .15 : r ? 1 : t.opacity ?? .9
							};
							return u ? /* @__PURE__ */ m("path", {
								d: ie(n, l, J, c, re),
								...d
							}, t.key) : /* @__PURE__ */ m("rect", {
								x: n,
								y: l,
								width: J,
								height: c,
								...d
							}, t.key);
						}),
						U.has(t) && /* @__PURE__ */ m("text", {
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
			Y && I !== null && /* @__PURE__ */ m("g", {
				pointerEvents: "none",
				children: (() => {
					let e = Q(I) + J / 2, t = ce?.(Y, A) ?? A.map((e) => ({
						key: e.key,
						label: e.label,
						value: v(Y, e.key)
					})), r = y(Y, A), i = c(e, g.top + W - $(r), {
						boundsHeight: z,
						boundsWidth: P,
						height: 28 + t.length * 15,
						offset: 8,
						width: o([_(Y.date), ...t.map((e) => `${e.label} ${Z(e.value)}`)], {
							maxWidth: 240,
							minWidth: 150,
							paddingX: 48
						})
					}), a = i.x + 10, s = i.x + i.width - 10;
					return /* @__PURE__ */ h(ne, { children: [
						/* @__PURE__ */ m("line", {
							x1: e,
							y1: g.top,
							x2: e,
							y2: g.top + W,
							stroke: "var(--border-strong)",
							strokeWidth: 1,
							strokeDasharray: "3 3"
						}),
						/* @__PURE__ */ m("rect", {
							x: i.x,
							y: i.y,
							width: i.width,
							height: i.height,
							rx: 4,
							fill: "var(--bg-tooltip, var(--bg-tertiary))",
							stroke: "var(--border)",
							strokeWidth: 1
						}),
						/* @__PURE__ */ m("text", {
							x: a,
							y: i.y + 14,
							fill: "var(--text-primary)",
							fontSize: 10,
							fontWeight: 600,
							children: _(Y.date)
						}),
						t.map((e, t) => {
							let r = e.tone ? n(e) : A.find((t) => t.key === e.key)?.color, o = i.y + 30 + t * 15;
							return /* @__PURE__ */ h("g", { children: [
								r && /* @__PURE__ */ m("rect", {
									x: a,
									y: o - 6,
									width: 6,
									height: 6,
									rx: 1,
									fill: r
								}),
								/* @__PURE__ */ m("text", {
									x: r ? a + 12 : a,
									y: o,
									fill: "var(--text-secondary)",
									fontSize: 10,
									children: e.label
								}),
								/* @__PURE__ */ m("text", {
									x: s,
									y: o,
									textAnchor: "end",
									fill: "var(--text-primary)",
									fontSize: 10,
									fontWeight: 600,
									children: Z(e.value)
								})
							] }, e.key ?? t);
						})
					] });
				})()
			})
		]
	});
}
//#endregion
export { b as StackedBarChart };
