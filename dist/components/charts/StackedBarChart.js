import { cn as e } from "../../lib/cn.js";
import { useClassNameWarning as t } from "../../lib/dev.js";
import { resolveChartColor as n } from "../../lib/seriesColors.js";
import { ValueGrid as r } from "./ChartGrid.js";
import { svgState as i } from "./ChartState.js";
import { clamp as a } from "../../lib/math.js";
import { checkChartName as o, estimateTooltipWidth as s, formatCompactValue as c, getSvgTooltipPosition as l } from "./chartUtils.js";
import { useBarChartSize as u } from "./useChartSize.js";
import { getBarAxisLayout as d, useBarNavigation as ee } from "./barChartUtils.js";
import { BarGradient as te } from "./BarGradient.js";
import { useChartLegend as ne } from "./legend.js";
import { useId as re, useMemo as f } from "react";
import { Fragment as ie, jsx as p, jsxs as m } from "react/jsx-runtime";
//#region src/components/charts/StackedBarChart.tsx
var h = {
	top: 20,
	right: 12,
	bottom: 30,
	left: 48
}, ae = 4;
function g(e) {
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
function _(e, t) {
	let n = e[t];
	if (typeof n == "number") return Number.isFinite(n) ? n : 0;
	if (typeof n == "string") {
		let e = Number(n);
		return Number.isFinite(e) ? e : 0;
	}
	return 0;
}
function v(e, t) {
	return t.reduce((t, n) => t + Math.max(0, _(e, n.key)), 0);
}
function oe(e, t, n, r, i) {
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
function y({ gridLines: y, fillStyle: b = "solid", loading: x, emptyMessage: se, data: S, onDatumActivate: ce, segments: C, height: w = 220, "aria-label": T, tooltipRows: le, valueFormatter: ue, tooltipValueFormatter: de, xLabelCount: E = 6, barGap: fe, minBarWidth: pe = 1, className: D, ref: me, ...O }) {
	t("StackedBarChart", D), o("StackedBarChart", T);
	let k = ne(), A = C.map((e, t) => ({
		...e,
		color: k?.byKey.get(e.key)?.color ?? n(e, t)
	})).filter((e) => !k?.hidden.has(e.key)), j = re(), { rootRef: M, size: N, viewBoxWidth: P } = u(me), F = ee(S, ce, O), { hoverIndex: I, setHoverIndex: L } = F, R = w === "auto" ? a(Math.round(P / 3), 160, 400) : Math.max(h.top + h.bottom + 1, w), z = N?.height ?? R, B = f(() => S.map((e) => g(e.date)), [S]), { left: V, plotWidth: H, indices: U } = f(() => d(B, E, N?.width, h), [
		B,
		E,
		N?.width
	]), W = Math.max(1, z - h.top - h.bottom), G = S.reduce((e, t) => Math.max(e, v(t, k?.preserveDomain ? C : A)), 1), K = Math.ceil(G / 2), he = K > 0 && K < G, ge = fe ?? (S.length > 60 ? 2 : S.length > 30 ? 3 : 6), _e = Math.max(1, pe), ve = S.length > 1 ? Math.max(0, (H - S.length * _e) / Math.max(S.length - 1, 1)) : 0, q = S.length > 1 ? Math.min(Math.max(0, ge), ve) : 0, J = S.length > 0 ? (H - q * Math.max(S.length - 1, 0)) / S.length : 0, Y = I === null ? null : S[I], X = ue ?? c, Z = de ?? ((e) => e.toLocaleString());
	function Q(e) {
		return V + e * (J + q);
	}
	function $(e) {
		return e / G * W;
	}
	return x || !S.length || !A.length ? i({
		loading: x,
		emptyMessage: se
	}, T, R, /* @__PURE__ */ p("svg", {
		...O,
		ref: M,
		className: D
	})) : /* @__PURE__ */ m("svg", {
		ref: M,
		...O,
		width: "100%",
		height: N && R,
		viewBox: `0 0 ${P} ${z}`,
		className: e("select-none", D),
		...F.chartProps,
		"aria-label": T,
		children: [
			b === "gradient" && /* @__PURE__ */ p("defs", { children: A.map(({ key: e, color: t }, n) => /* @__PURE__ */ p(te, {
				color: t,
				id: `${j}-${n}`
			}, e)) }),
			/* @__PURE__ */ p("text", {
				x: V - 8,
				y: h.top,
				textAnchor: "end",
				dominantBaseline: "central",
				fill: "var(--text-tertiary)",
				fontSize: 10,
				children: X(G)
			}),
			y === void 0 && he && /* @__PURE__ */ p("text", {
				x: V - 8,
				y: h.top + W / 2,
				textAnchor: "end",
				dominantBaseline: "central",
				fill: "var(--text-tertiary)",
				fontSize: 10,
				children: X(K)
			}),
			/* @__PURE__ */ p("text", {
				x: V - 8,
				y: h.top + W,
				textAnchor: "end",
				dominantBaseline: "central",
				fill: "var(--text-tertiary)",
				fontSize: 10,
				children: "0"
			}),
			/* @__PURE__ */ p("line", {
				x1: V,
				y1: h.top + W,
				x2: V + H,
				y2: h.top + W,
				stroke: "var(--border)",
				strokeWidth: 1
			}),
			/* @__PURE__ */ p(r, {
				gridLines: y,
				left: V,
				right: V + H,
				top: h.top,
				bottom: h.top + W,
				max: G,
				format: X,
				x: Array.from(U, (e) => Q(e) + J / 2)
			}),
			S.map((e, t) => {
				let n = Q(t), r = I === t, i = 0, a = A.map((t, n) => ({
					index: n,
					segment: t,
					value: Math.max(0, _(e, t.key))
				})).filter(({ value: e }) => e > 0);
				return /* @__PURE__ */ m("g", {
					...F.barProps(t),
					onMouseEnter: () => L(t),
					onMouseLeave: () => L(null),
					onPointerEnter: () => L(t),
					onPointerDown: () => L(t),
					onPointerLeave: () => L(null),
					onFocus: () => L(t),
					onBlur: () => L(null),
					"aria-label": `${B[t]}: ${Z(v(e, A))}`,
					children: [
						/* @__PURE__ */ p("rect", {
							x: n,
							y: h.top,
							width: J,
							height: W,
							fill: "transparent"
						}),
						a.map(({ index: e, segment: t, value: o }, s) => {
							let c = $(o), l = h.top + W - i - c, u = s === a.length - 1;
							i += c;
							let d = {
								...k?.markProps(t.key),
								fill: b === "gradient" && !r ? `url(#${j}-${e})` : t.color,
								className: "transition-opacity duration-[100ms]",
								opacity: k?.dimmed(t.key) ? .15 : r ? 1 : t.opacity ?? .9
							};
							return u ? /* @__PURE__ */ p("path", {
								d: oe(n, l, J, c, ae),
								...d
							}, t.key) : /* @__PURE__ */ p("rect", {
								x: n,
								y: l,
								width: J,
								height: c,
								...d
							}, t.key);
						}),
						U.has(t) && /* @__PURE__ */ p("text", {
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
			Y && I !== null && /* @__PURE__ */ p("g", {
				pointerEvents: "none",
				children: (() => {
					let e = Q(I) + J / 2, t = le?.(Y, A) ?? A.map((e) => ({
						key: e.key,
						label: e.label,
						value: _(Y, e.key)
					})), r = v(Y, A), i = l(e, h.top + W - $(r), {
						boundsHeight: z,
						boundsWidth: P,
						height: 28 + t.length * 15,
						offset: 8,
						width: s([g(Y.date), ...t.map((e) => `${e.label} ${Z(e.value)}`)], {
							maxWidth: 240,
							minWidth: 150,
							paddingX: 48
						})
					}), a = i.x + 10, o = i.x + i.width - 10;
					return /* @__PURE__ */ m(ie, { children: [
						/* @__PURE__ */ p("line", {
							x1: e,
							y1: h.top,
							x2: e,
							y2: h.top + W,
							stroke: "var(--border-strong)",
							strokeWidth: 1,
							strokeDasharray: "3 3"
						}),
						/* @__PURE__ */ p("rect", {
							x: i.x,
							y: i.y,
							width: i.width,
							height: i.height,
							rx: 4,
							fill: "var(--bg-tooltip, var(--bg-tertiary))",
							stroke: "var(--border)",
							strokeWidth: 1
						}),
						/* @__PURE__ */ p("text", {
							x: a,
							y: i.y + 14,
							fill: "var(--text-primary)",
							fontSize: 10,
							fontWeight: 600,
							children: g(Y.date)
						}),
						t.map((e, t) => {
							let r = e.tone ? n(e) : A.find((t) => t.key === e.key)?.color, s = i.y + 30 + t * 15;
							return /* @__PURE__ */ m("g", { children: [
								r && /* @__PURE__ */ p("rect", {
									x: a,
									y: s - 6,
									width: 6,
									height: 6,
									rx: 1,
									fill: r
								}),
								/* @__PURE__ */ p("text", {
									x: r ? a + 12 : a,
									y: s,
									fill: "var(--text-secondary)",
									fontSize: 10,
									children: e.label
								}),
								/* @__PURE__ */ p("text", {
									x: o,
									y: s,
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
export { y as StackedBarChart };
