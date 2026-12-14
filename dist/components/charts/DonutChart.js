import { cn as e } from "../../lib/cn.js";
import { getPositiveValue as t, resolveChartColor as n } from "./chartUtils.js";
import { useChartSize as r } from "./useChartSize.js";
import { useLegendState as i } from "./legend.js";
import { LegendKeys as a } from "./LegendKeys.js";
import { useRef as o, useState as s } from "react";
import { jsx as c, jsxs as l } from "react/jsx-runtime";
//#region src/components/charts/DonutChart.tsx
function u(e, n) {
	let r = e.reduce((e, n) => e + t(n.value), 0), i = 0;
	return e.map((e) => {
		let a = t(e.value), o = r > 0 ? a / r * n : 0, s = n - o, c = i / n * 360 - 90, l = c + o / n * 180, u = r > 0 ? a / r * 100 : 0;
		return i += o, {
			segment: e,
			segmentLength: o,
			dashOffset: s,
			rotation: c,
			midAngle: l,
			percentage: u
		};
	});
}
function d({ segments: d, size: f = 180, strokeWidth: p = 28, valueFormatter: m, percentageFormatter: h, showLegend: g = !0, "aria-label": _ = "Donut chart", className: v, ref: y, ...b }) {
	let [x, S] = s(null), C = d.reduce((e, n) => e + t(n.value), 0), w = Math.max(1, f), T = Math.max(1, Math.min(p, w - 1)), E = Math.max(.5, (w - T) / 2), D = u(d, 2 * Math.PI * E), O = m ?? ((e) => e.toLocaleString()), k = h ?? ((e) => `${e.toFixed(1)}%`), A = i(d.map((e) => ({
		key: e.name,
		label: e.name,
		color: e.color,
		value: O(t(e.value))
	})), "highlight"), j = x === null ? A.active : d[x]?.name, M = d.findIndex((e) => e.name === j), N = M < 0 ? null : M, P = w + 12, F = P / 2, I = o(null), L = r(I)?.width ?? P;
	return /* @__PURE__ */ l("div", {
		ref: y,
		...b,
		className: e("flex flex-col items-center gap-4", v),
		children: [/* @__PURE__ */ l("div", {
			ref: I,
			className: "relative flex w-full justify-center",
			children: [/* @__PURE__ */ l("svg", {
				width: P,
				height: P,
				viewBox: `0 0 ${P} ${P}`,
				className: "select-none",
				onMouseLeave: () => S(null),
				onPointerLeave: () => S(null),
				role: "img",
				"aria-label": _,
				children: [
					D.map((e, n) => /* @__PURE__ */ c("circle", {
						cx: F,
						cy: F,
						r: E,
						fill: "none",
						stroke: "transparent",
						strokeWidth: T + 12 + 8,
						strokeDasharray: `${e.segmentLength} ${e.dashOffset}`,
						strokeLinecap: "butt",
						transform: `rotate(${e.rotation} ${F} ${F})`,
						onMouseEnter: () => S(n),
						onPointerEnter: () => S(n),
						onPointerDown: () => S(n),
						onFocus: () => S(n),
						onBlur: () => S(null),
						tabIndex: 0,
						role: "button",
						"aria-label": `${e.segment.name}: ${O(t(e.segment.value))} (${k(e.percentage)})`,
						className: "cursor-pointer"
					}, `hit-${e.segment.name}`)),
					D.map((e, t) => {
						let r = N === t, i = e.midAngle * Math.PI / 180, a = r ? Math.cos(i) * 6 : 0, o = r ? Math.sin(i) * 6 : 0;
						return /* @__PURE__ */ c("circle", {
							cx: F,
							cy: F,
							r: E,
							fill: "none",
							stroke: n(e.segment.color),
							strokeWidth: r ? T + 4 : T,
							strokeDasharray: `${e.segmentLength} ${e.dashOffset}`,
							strokeLinecap: "butt",
							transform: `translate(${a} ${o}) rotate(${e.rotation} ${F} ${F})`,
							opacity: N !== null && !r ? .5 : 1,
							style: { transition: "all 100ms ease-out" },
							className: "pointer-events-none"
						}, e.segment.name);
					}),
					/* @__PURE__ */ c("text", {
						x: F,
						y: F - 6,
						textAnchor: "middle",
						dominantBaseline: "central",
						fill: "var(--text-primary)",
						fontSize: 18,
						fontWeight: 700,
						className: "pointer-events-none",
						children: O(N === null ? C : t(D[N].segment.value))
					}),
					/* @__PURE__ */ c("text", {
						x: F,
						y: F + 12,
						textAnchor: "middle",
						dominantBaseline: "central",
						fill: "var(--text-tertiary)",
						fontSize: 10,
						className: "pointer-events-none",
						children: N === null ? "Total" : D[N].segment.name
					})
				]
			}), N !== null && (() => {
				let r = D[N], i = r.midAngle * Math.PI / 180, a = Math.cos(i), o = Math.sin(i), s = (L - P) / 2 - 6, u = Math.abs(o) < .5 && s >= 56, d = u && s < 108, f = n(r.segment.color), p = O(t(r.segment.value)), m = k(r.percentage), h = u ? {
					[a < 0 ? "right" : "left"]: L - s,
					top: F + o * E,
					transform: "translateY(-50%)",
					maxWidth: s
				} : {
					[o < 0 ? "top" : "bottom"]: 0,
					[a < 0 ? "left" : "right"]: Math.max(0, (L - P) / 2),
					maxWidth: "100%"
				};
				return /* @__PURE__ */ c("div", {
					className: e("ui-glass ui-glass-popover bg-bg-tertiary border-border pointer-events-none absolute z-10 rounded-md border py-1.5 shadow-lg", d ? "px-1" : "px-2.5"),
					style: h,
					children: /* @__PURE__ */ l("div", {
						className: e("flex items-center justify-center", d ? "flex-col" : "flex-wrap gap-x-2"),
						children: [/* @__PURE__ */ l("span", {
							className: "flex items-center gap-2 text-text-secondary text-xs",
							children: [!d && /* @__PURE__ */ c("span", {
								className: "h-2 w-2 shrink-0 rounded-full",
								style: { backgroundColor: f }
							}), r.segment.name]
						}), /* @__PURE__ */ l("span", {
							className: e("flex items-center", d ? "flex-col" : "gap-2"),
							children: [/* @__PURE__ */ c("span", {
								className: "text-text-primary text-xs font-semibold",
								children: p
							}), /* @__PURE__ */ l("span", {
								className: "text-text-tertiary text-2xs",
								children: [
									"(",
									m,
									")"
								]
							})]
						})]
					})
				});
			})()]
		}), g && /* @__PURE__ */ c(a, {
			label: _ + " slices",
			legend: A,
			active: j,
			centered: !0
		})]
	});
}
//#endregion
export { d as DonutChart };
