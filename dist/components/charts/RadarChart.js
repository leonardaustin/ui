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
	let [D, O] = l(null), k = Math.max(80, _), A = Math.max(s(g ?? 0), ...h.map((e) => s(e.value)), 1), j = k / 2, M = Math.max(1, j - Math.max(0, y) - 12), N = h.length > 0 ? 2 * Math.PI / h.length : 0, P = Math.max(1, Math.floor(v)), F = S ?? String, I = h.map((e, t) => {
		let n = b?.(e.label, e, t) ?? e.label, r = c(n, x);
		return {
			displayLabel: r,
			isTruncated: r !== n,
			label: n
		};
	});
	function L(e, t) {
		return [j + t * Math.cos(e - Math.PI / 2), j + t * Math.sin(e - Math.PI / 2)];
	}
	let R = h.map((e, t) => {
		let n = i(s(e.value), 0, A) / A * M;
		return L(t * N, n);
	}), z = R.map((e) => `${e[0]},${e[1]}`).join(" ");
	if (f || !h.length) return /* @__PURE__ */ u("div", {
		...E,
		className: w,
		ref: T,
		children: r({
			loading: f,
			emptyMessage: p
		}, C, k)
	});
	let B = n({ tone: m });
	return /* @__PURE__ */ d("div", {
		ref: T,
		...E,
		className: e("relative flex flex-col items-center", w),
		children: [/* @__PURE__ */ d("svg", {
			width: k,
			height: k,
			viewBox: `0 0 ${k} ${k}`,
			className: "select-none",
			role: "img",
			"aria-label": C,
			children: [
				h.length > 0 && Array.from({ length: P }, (e, t) => {
					let n = (t + 1) / P * M;
					return /* @__PURE__ */ u("polygon", {
						points: h.map((e, t) => L(t * N, n)).map((e) => `${e[0]},${e[1]}`).join(" "),
						fill: "none",
						stroke: "var(--border)",
						strokeWidth: 1,
						opacity: .5
					}, t);
				}),
				h.map((e, t) => {
					let [n, r] = L(t * N, M);
					return /* @__PURE__ */ u("line", {
						x1: j,
						y1: j,
						x2: n,
						y2: r,
						stroke: "var(--border)",
						strokeWidth: 1,
						opacity: .3
					}, t);
				}),
				h.length > 0 && /* @__PURE__ */ u("polygon", {
					points: z,
					fill: B,
					fillOpacity: .15,
					stroke: B,
					strokeWidth: 2,
					strokeLinejoin: "round"
				}),
				R.map((e, t) => {
					let n = D === t, r = F(h[t].value);
					return /* @__PURE__ */ u("circle", {
						cx: e[0],
						cy: e[1],
						r: n ? 5 : 3,
						fill: B,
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
						"aria-label": `${I[t].label}: ${r}`,
						className: "cursor-pointer",
						style: { transition: "r 150ms" }
					}, t);
				}),
				h.map((e, t) => {
					let n = M + Math.max(0, y), [r, i] = L(t * N, n), a = I[t], o = Math.max(48, a.displayLabel.length * 6 + 12), s = F(e.value);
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
						"aria-label": `${a.label}: ${s}`,
						children: [/* @__PURE__ */ u("rect", {
							x: r - o / 2,
							y: i - 10,
							width: o,
							height: 20,
							fill: "transparent"
						}), /* @__PURE__ */ d("text", {
							x: r,
							y: i,
							textAnchor: "middle",
							dominantBaseline: "central",
							fill: D === t ? "var(--text-primary)" : "var(--text-tertiary)",
							fontSize: 10,
							fontWeight: D === t ? 600 : 400,
							style: { transition: "all 150ms" },
							children: [a.isTruncated && /* @__PURE__ */ u("title", { children: a.label }), a.displayLabel]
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
						style: { backgroundColor: B },
						className: "h-2 w-2 shrink-0 rounded-full"
					}),
					/* @__PURE__ */ u("span", {
						className: e("text-text-secondary text-xs whitespace-nowrap"),
						children: I[D].label
					}),
					/* @__PURE__ */ u("span", {
						className: "text-text-primary text-xs font-semibold",
						children: F(h[D].value)
					})
				]
			})
		})]
	});
}
//#endregion
export { f as RadarChart };
