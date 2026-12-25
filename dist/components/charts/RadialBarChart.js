import { cn as e } from "../../lib/cn.js";
import { useClassNameWarning as t } from "../../lib/dev.js";
import { withSeriesColor as n } from "../../lib/seriesColors.js";
import { chartState as r } from "./ChartState.js";
import { clamp as i } from "../../lib/math.js";
import { checkChartName as a, estimateTooltipWidth as o, getFloatingTooltipStyle as s, getPositiveValue as c } from "./chartUtils.js";
import { useLegendState as l } from "./legend.js";
import { LegendKeys as u } from "./LegendKeys.js";
import { useRef as d, useState as f } from "react";
import { jsx as p, jsxs as m } from "react/jsx-runtime";
//#region src/components/charts/RadialBarChart.tsx
function h({ loading: h, emptyMessage: g, segments: _, size: v = 200, strokeWidth: y = 14, gap: b = 6, valueFormatter: x, percentageFormatter: S, showLegend: C = !0, "aria-label": w, className: T, ref: E, ...D }) {
	t("RadialBarChart", T), a("RadialBarChart", w);
	let O = _.map(n), [k, A] = f(null), [j, M] = f({
		x: 0,
		y: 0
	}), N = d(null), P = Math.max(1, v), F = Math.max(1, Math.min(y, P)), I = Math.max(0, b), L = P / 2, R = Math.max(0, (P - 40) / 2), z = x ?? String, B = S ?? ((e) => `${Math.round(e)}%`), V = l(O.map((e) => ({
		key: e.label,
		label: e.label,
		color: e.color,
		value: B(X(e))
	})), "toggle"), H = O.filter((e) => !V.hidden.has(e.label)), U = k === null ? V.active : H[k]?.label, W = H.findIndex((e) => e.label === U), G = W < 0 ? null : W, K = H.reduce((e, t, n) => R - n * (F + I) > 0 ? n : e, -1);
	function q(e) {
		let t = N.current?.getBoundingClientRect();
		t && M({
			x: e.clientX - t.left,
			y: e.clientY - t.top
		});
	}
	function J(e) {
		M({
			x: L,
			y: L
		}), A(e);
	}
	function Y(e) {
		let t = c(e.max);
		return t <= 0 ? 0 : i(c(e.value) / t, 0, 1);
	}
	function X(e) {
		return Y(e) * 100;
	}
	return h || !O.length ? /* @__PURE__ */ p("div", {
		...D,
		className: T,
		ref: E,
		children: r({
			loading: h,
			emptyMessage: g
		}, w, P)
	}) : /* @__PURE__ */ m("div", {
		ref: E,
		...D,
		className: e("flex flex-col items-center gap-4", T),
		children: [/* @__PURE__ */ m("div", {
			className: "relative",
			ref: N,
			onPointerMove: q,
			children: [/* @__PURE__ */ m("svg", {
				width: P,
				height: P,
				viewBox: `0 0 ${P} ${P}`,
				className: "select-none",
				role: "img",
				"aria-label": w,
				children: [H.map((e, t) => {
					let n = R - t * (F + I);
					if (n <= 0) return null;
					let r = 2 * Math.PI * n, i = r * Y(e), a = r - i, o = e.color, s = G === t, c = X(e);
					return /* @__PURE__ */ m("g", {
						onMouseEnter: () => A(t),
						onMouseLeave: () => A(null),
						onPointerEnter: () => A(t),
						onPointerDown: () => A(t),
						onPointerLeave: () => A(null),
						onFocus: () => J(t),
						onBlur: () => A(null),
						className: "cursor-pointer",
						tabIndex: 0,
						role: "button",
						"aria-label": `${e.label}: ${B(c)} (${z(e.value)}/${z(e.max)})`,
						children: [/* @__PURE__ */ p("circle", {
							cx: L,
							cy: L,
							r: n,
							fill: "none",
							stroke: "var(--border)",
							strokeWidth: F,
							opacity: .3
						}), /* @__PURE__ */ p("circle", {
							cx: L,
							cy: L,
							r: n,
							fill: "none",
							stroke: o,
							strokeWidth: s ? F + 4 : F,
							strokeDasharray: `${i} ${a}`,
							strokeLinecap: "round",
							transform: `rotate(-90 ${L} ${L})`,
							opacity: G !== null && !s ? .4 : 1,
							className: "pointer-events-none",
							style: { transition: "all 100ms ease-out" }
						})]
					}, e.label);
				}), K >= 0 && (() => {
					let e = R - K * (F + I) - F / 2;
					return /* @__PURE__ */ p("circle", {
						cx: L,
						cy: L,
						r: Math.max(0, e),
						fill: "transparent",
						onMouseEnter: () => A(K),
						onMouseLeave: () => A(null),
						onPointerEnter: () => A(K),
						onPointerDown: () => A(K),
						onPointerLeave: () => A(null),
						onFocus: () => J(K),
						onBlur: () => A(null),
						tabIndex: 0,
						role: "button",
						"aria-label": `${H[K].label}: ${B(X(H[K]))}`,
						className: "cursor-pointer"
					});
				})()]
			}), G !== null && k !== null && (() => {
				let e = H[G];
				if (!e) return null;
				let t = X(e), n = e.color, r = B(t), i = `${z(e.value)}/${z(e.max)}`;
				return /* @__PURE__ */ p("div", {
					className: "ui-glass ui-glass-popover bg-bg-tertiary border-border pointer-events-none absolute z-10 rounded-md border px-2.5 py-1.5 shadow-lg",
					style: s({
						anchorX: j.x,
						anchorY: j.y,
						boundsHeight: P,
						boundsWidth: P,
						height: 30,
						margin: 4,
						offset: 8,
						width: o([`${e.label} ${r} ${i}`], {
							maxWidth: 220,
							minWidth: 112
						})
					}),
					children: /* @__PURE__ */ m("div", {
						className: "flex items-center gap-2",
						children: [
							/* @__PURE__ */ p("span", {
								className: "h-2 w-2 shrink-0 rounded-full",
								style: { backgroundColor: n }
							}),
							/* @__PURE__ */ p("span", {
								className: "text-text-secondary text-xs whitespace-nowrap",
								children: e.label
							}),
							/* @__PURE__ */ p("span", {
								className: "text-text-primary text-xs font-semibold",
								children: r
							}),
							/* @__PURE__ */ m("span", {
								className: "text-text-tertiary text-2xs",
								children: [
									"(",
									i,
									")"
								]
							})
						]
					})
				});
			})()]
		}), C && /* @__PURE__ */ p(u, {
			label: w + " rings",
			legend: V,
			active: U,
			centered: !0
		})]
	});
}
//#endregion
export { h as RadialBarChart };
