import { cn as e } from "../../lib/cn.js";
import { useClassNameWarning as t } from "../../lib/dev.js";
import { resolveChartColor as n } from "../../lib/seriesColors.js";
import { chartState as r } from "./ChartState.js";
import { clamp as i } from "../../lib/math.js";
import { checkChartName as a, checkChartTone as o, getPositiveValue as s, truncateChartLabel as c } from "./chartUtils.js";
import { useState as l } from "react";
import { jsx as u, jsxs as d } from "react/jsx-runtime";
//#region src/components/charts/RadarChart.tsx
function f({ loading: f, emptyMessage: p, tone: m, data: h, maxValue: g, size: _ = 240, rings: v = 4, labelOffset: y = 18, labelFormatter: b, maxLabelLength: x, valueFormatter: S, "aria-label": C, className: w, ref: T, ...E }) {
	t("RadarChart", w), a("RadarChart", C), o("RadarChart", m);
	let [D, O] = l(null), k = Math.max(80, _), A = Math.max(s(g ?? 0), ...h.map((e) => s(e.value)), 1), j = h.length > 0 ? 2 * Math.PI / h.length : 0, M = Math.max(1, Math.floor(v)), N = S ?? String, P = Math.max(0, y), F = h.map((e, t) => {
		let n = b?.(e.label, e, t) ?? e.label, r = c(n, x), i = 4;
		for (let e of r) i += /[MWmw@%]|[^\p{ASCII}]/u.test(e) ? 5 : 3;
		let a = Math.sin(t * j), o = -Math.cos(t * j);
		return {
			displayLabel: r,
			halfWidth: i,
			dx: a,
			dy: o,
			gapX: Math.abs(o) < .4 ? Math.max(P, i) : P,
			isTruncated: r !== n,
			label: n
		};
	}), I = Math.max(k / 2, ...F.map(({ halfWidth: e, gapX: t }) => e + t + 12)), L = F.reduce((e, { dx: t, halfWidth: n, gapX: r }) => t ? Math.min(e, (I - n) / Math.abs(t) - r) : e, I - P - 12);
	function R(e, t) {
		return [I + t * Math.cos(e - Math.PI / 2), I + t * Math.sin(e - Math.PI / 2)];
	}
	let z = h.map((e, t) => {
		let n = i(s(e.value), 0, A) / A * L;
		return R(t * j, n);
	}), B = z.map((e) => `${e[0]},${e[1]}`).join(" ");
	if (f || !h.length) return /* @__PURE__ */ u("div", {
		...E,
		className: w,
		ref: T,
		children: r({
			loading: f,
			emptyMessage: p
		}, C, k)
	});
	let V = n({ tone: m });
	return /* @__PURE__ */ d("div", {
		ref: T,
		...E,
		className: e("relative flex flex-col items-center", w),
		children: [/* @__PURE__ */ d("svg", {
			width: k,
			height: k,
			viewBox: `0 0 ${I * 2} ${I * 2}`,
			className: "max-w-full select-none",
			role: "img",
			"aria-label": C,
			children: [
				h.length > 0 && Array.from({ length: M }, (e, t) => {
					let n = (t + 1) / M * L;
					return /* @__PURE__ */ u("polygon", {
						points: h.map((e, t) => R(t * j, n)).map((e) => `${e[0]},${e[1]}`).join(" "),
						fill: "none",
						stroke: "var(--border)",
						strokeWidth: 1,
						opacity: .5
					}, t);
				}),
				h.map((e, t) => {
					let [n, r] = R(t * j, L);
					return /* @__PURE__ */ u("line", {
						x1: I,
						y1: I,
						x2: n,
						y2: r,
						stroke: "var(--border)",
						strokeWidth: 1,
						opacity: .3
					}, t);
				}),
				h.length > 0 && /* @__PURE__ */ u("polygon", {
					points: B,
					fill: V,
					fillOpacity: .15,
					stroke: V,
					strokeWidth: 2,
					strokeLinejoin: "round"
				}),
				z.map((e, t) => {
					let n = D === t, r = N(h[t].value);
					return /* @__PURE__ */ u("circle", {
						cx: e[0],
						cy: e[1],
						r: n ? 5 : 3,
						fill: V,
						stroke: "var(--bg-secondary)",
						strokeWidth: 2,
						onMouseEnter: () => O(t),
						onMouseLeave: () => O(null),
						onPointerEnter: () => O(t),
						onPointerDown: () => O(t),
						onPointerLeave: () => O(null),
						onFocus: () => O(t),
						onBlur: () => O(null),
						tabIndex: 0,
						role: "button",
						"aria-label": `${F[t].label}: ${r}`,
						className: "cursor-pointer",
						style: { transition: "r 150ms" }
					}, t);
				}),
				h.map((e, t) => {
					let n = F[t], { dx: r, dy: a, gapX: o, halfWidth: s } = n, c = I + (L + o) * r, l = I + L * a + P * i(a * 2, -1, 1), f = Math.max(48, s * 2 + 4), p = N(e.value);
					return /* @__PURE__ */ d("g", {
						onMouseEnter: () => O(t),
						onMouseLeave: () => O(null),
						onPointerEnter: () => O(t),
						onPointerDown: () => O(t),
						onPointerLeave: () => O(null),
						onFocus: () => O(t),
						onBlur: () => O(null),
						className: "cursor-pointer",
						tabIndex: 0,
						role: "button",
						"aria-label": `${n.label}: ${p}`,
						children: [/* @__PURE__ */ u("rect", {
							x: c - f / 2,
							y: l - 10,
							width: f,
							height: 20,
							fill: "transparent"
						}), /* @__PURE__ */ d("text", {
							x: c,
							y: l,
							textAnchor: "middle",
							dominantBaseline: "central",
							fill: D === t ? "var(--text-primary)" : "var(--text-tertiary)",
							fontSize: 10,
							fontWeight: D === t ? 600 : 400,
							style: { transition: "all 150ms" },
							children: [n.isTruncated && /* @__PURE__ */ u("title", { children: n.label }), n.displayLabel]
						})]
					}, e.label);
				})
			]
		}), D !== null && /* @__PURE__ */ u("div", {
			className: "ui-glass ui-glass-popover bg-bg-tertiary border-border pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-md border px-2.5 py-1.5 shadow-lg",
			children: /* @__PURE__ */ d("div", {
				className: "flex items-center gap-2",
				children: [
					/* @__PURE__ */ u("span", {
						style: { backgroundColor: V },
						className: "h-2 w-2 shrink-0 rounded-full"
					}),
					/* @__PURE__ */ u("span", {
						className: e("text-text-secondary text-xs whitespace-nowrap"),
						children: F[D].label
					}),
					/* @__PURE__ */ u("span", {
						className: "text-text-primary text-xs font-semibold",
						children: N(h[D].value)
					})
				]
			})
		})]
	});
}
//#endregion
export { f as RadarChart };
