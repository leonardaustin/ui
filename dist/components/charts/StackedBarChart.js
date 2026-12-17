import { cn as e } from "../../lib/cn.js";
import { useClassNameWarning as t } from "../../lib/dev.js";
import { resolveChartColor as n } from "../../lib/seriesColors.js";
import { svgState as r } from "./ChartState.js";
import { checkChartName as i, estimateTooltipWidth as a, formatCompactValue as o, getSvgTooltipPosition as s } from "./chartUtils.js";
import { useBarChartSize as c } from "./useChartSize.js";
import { getBarAxisLayout as l, useBarNavigation as u } from "./barChartUtils.js";
import { useChartLegend as ee } from "./legend.js";
import { useMemo as d } from "react";
import { Fragment as te, jsx as f, jsxs as p } from "react/jsx-runtime";
//#region src/components/charts/StackedBarChart.tsx
var m = {
	top: 20,
	right: 12,
	bottom: 30,
	left: 48
}, ne = 4;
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
function y({ loading: y, emptyMessage: b, data: x, onDatumActivate: re, segments: S, height: ie = 220, "aria-label": C, tooltipRows: ae, valueFormatter: oe, tooltipValueFormatter: se, xLabelCount: w = 6, barGap: T, minBarWidth: E = 1, className: D, ref: ce, ...O }) {
	t("StackedBarChart", D), i("StackedBarChart", C);
	let k = ee(), A = S.map((e, t) => ({
		...e,
		color: k?.byKey.get(e.key)?.color ?? n(e, t)
	})).filter((e) => !k?.hidden.has(e.key)), { rootRef: j, size: M, viewBoxWidth: N } = c(ce), P = u(x, re, O), { hoverIndex: F, setHoverIndex: I } = P, L = Math.max(m.top + m.bottom + 1, ie), R = M?.height ?? L, z = d(() => x.map((e) => h(e.date)), [x]), { left: B, plotWidth: V, indices: H } = d(() => l(z, w, M?.width, m), [
		z,
		w,
		M?.width
	]), U = Math.max(1, R - m.top - m.bottom), W = x.reduce((e, t) => Math.max(e, _(t, k?.preserveDomain ? S : A)), 1), G = Math.ceil(W / 2), K = G > 0 && G < W, le = T ?? (x.length > 60 ? 2 : x.length > 30 ? 3 : 6), ue = Math.max(1, E), de = x.length > 1 ? Math.max(0, (V - x.length * ue) / Math.max(x.length - 1, 1)) : 0, q = x.length > 1 ? Math.min(Math.max(0, le), de) : 0, J = x.length > 0 ? (V - q * Math.max(x.length - 1, 0)) / x.length : 0, Y = F === null ? null : x[F], X = oe ?? o, Z = se ?? ((e) => e.toLocaleString());
	function Q(e) {
		return B + e * (J + q);
	}
	function $(e) {
		return e / W * U;
	}
	return y || !x.length || !A.length ? r({
		loading: y,
		emptyMessage: b
	}, C, L, /* @__PURE__ */ f("svg", {
		...O,
		ref: j,
		className: D
	})) : /* @__PURE__ */ p("svg", {
		ref: j,
		...O,
		width: "100%",
		height: M && L,
		viewBox: `0 0 ${N} ${R}`,
		className: e("select-none", D),
		...P.chartProps,
		"aria-label": C,
		children: [
			/* @__PURE__ */ f("text", {
				x: B - 8,
				y: m.top,
				textAnchor: "end",
				dominantBaseline: "central",
				fill: "var(--text-tertiary)",
				fontSize: 10,
				children: X(W)
			}),
			K && /* @__PURE__ */ f("text", {
				x: B - 8,
				y: m.top + U / 2,
				textAnchor: "end",
				dominantBaseline: "central",
				fill: "var(--text-tertiary)",
				fontSize: 10,
				children: X(G)
			}),
			/* @__PURE__ */ f("text", {
				x: B - 8,
				y: m.top + U,
				textAnchor: "end",
				dominantBaseline: "central",
				fill: "var(--text-tertiary)",
				fontSize: 10,
				children: "0"
			}),
			/* @__PURE__ */ f("line", {
				x1: B,
				y1: m.top + U,
				x2: B + V,
				y2: m.top + U,
				stroke: "var(--border)",
				strokeWidth: 1
			}),
			/* @__PURE__ */ f("line", {
				x1: B,
				y1: m.top + U / 2,
				x2: B + V,
				y2: m.top + U / 2,
				stroke: "var(--border)",
				strokeWidth: 1,
				strokeDasharray: "3 3",
				opacity: .5
			}),
			x.map((e, t) => {
				let n = Q(t), r = F === t, i = 0, a = A.map((t) => ({
					segment: t,
					value: Math.max(0, g(e, t.key))
				})).filter(({ value: e }) => e > 0);
				return /* @__PURE__ */ p("g", {
					...P.barProps(t),
					onMouseEnter: () => I(t),
					onMouseLeave: () => I(null),
					onPointerEnter: () => I(t),
					onPointerDown: () => I(t),
					onPointerLeave: () => I(null),
					onFocus: () => I(t),
					onBlur: () => I(null),
					"aria-label": `${z[t]}: ${Z(_(e, A))}`,
					children: [
						/* @__PURE__ */ f("rect", {
							x: n,
							y: m.top,
							width: J,
							height: U,
							fill: "transparent"
						}),
						a.map(({ segment: e, value: t }, o) => {
							let s = $(t), c = m.top + U - i - s, l = o === a.length - 1;
							i += s;
							let u = {
								...k?.markProps(e.key),
								fill: e.color,
								className: "transition-opacity duration-[100ms]",
								opacity: k?.dimmed(e.key) ? .15 : r ? 1 : e.opacity ?? .9
							};
							return l ? /* @__PURE__ */ f("path", {
								d: v(n, c, J, s, ne),
								...u
							}, e.key) : /* @__PURE__ */ f("rect", {
								x: n,
								y: c,
								width: J,
								height: s,
								...u
							}, e.key);
						}),
						H.has(t) && /* @__PURE__ */ f("text", {
							x: n + J / 2,
							y: R - 5,
							textAnchor: "middle",
							fill: "var(--text-tertiary)",
							fontSize: 10,
							children: z[t]
						})
					]
				}, `${e.date}-${t}`);
			}),
			Y && F !== null && /* @__PURE__ */ f("g", {
				pointerEvents: "none",
				children: (() => {
					let e = Q(F) + J / 2, t = ae?.(Y, A) ?? A.map((e) => ({
						key: e.key,
						label: e.label,
						value: g(Y, e.key)
					})), r = _(Y, A), i = s(e, m.top + U - $(r), {
						boundsHeight: R,
						boundsWidth: N,
						height: 28 + t.length * 15,
						offset: 8,
						width: a([h(Y.date), ...t.map((e) => `${e.label} ${Z(e.value)}`)], {
							maxWidth: 240,
							minWidth: 150
						})
					}), o = i.x + 10, c = i.x + i.width - 10;
					return /* @__PURE__ */ p(te, { children: [
						/* @__PURE__ */ f("line", {
							x1: e,
							y1: m.top,
							x2: e,
							y2: m.top + U,
							stroke: "var(--border-strong)",
							strokeWidth: 1,
							strokeDasharray: "3 3"
						}),
						/* @__PURE__ */ f("rect", {
							x: i.x,
							y: i.y,
							width: i.width,
							height: i.height,
							rx: 4,
							fill: "var(--bg-tooltip, var(--bg-tertiary))",
							stroke: "var(--border)",
							strokeWidth: 1
						}),
						/* @__PURE__ */ f("text", {
							x: o,
							y: i.y + 14,
							fill: "var(--text-primary)",
							fontSize: 10,
							fontWeight: 600,
							children: h(Y.date)
						}),
						t.map((e, t) => {
							let r = e.tone ? n(e) : A.find((t) => t.key === e.key)?.color, a = i.y + 30 + t * 15;
							return /* @__PURE__ */ p("g", { children: [
								r && /* @__PURE__ */ f("rect", {
									x: o,
									y: a - 6,
									width: 6,
									height: 6,
									rx: 1,
									fill: r
								}),
								/* @__PURE__ */ f("text", {
									x: r ? o + 12 : o,
									y: a,
									fill: "var(--text-secondary)",
									fontSize: 10,
									children: e.label
								}),
								/* @__PURE__ */ f("text", {
									x: c,
									y: a,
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
