import { cn as e } from "../../lib/cn.js";
import { useClassNameWarning as t } from "../../lib/dev.js";
import { withSeriesColor as n } from "../../lib/seriesColors.js";
import { chartState as r } from "./ChartState.js";
import { checkChartName as i, getPositiveValue as a } from "./chartUtils.js";
import { useChartSize as o } from "./useChartSize.js";
import { useLegendState as s } from "./legend.js";
import { LegendKeys as c } from "./LegendKeys.js";
import { useState as l } from "react";
import { jsx as u, jsxs as d } from "react/jsx-runtime";
//#region src/components/charts/DonutChart.tsx
function f(e, t) {
	let n = e.reduce((e, t) => e + a(t.value), 0), r = 0;
	return e.map((e) => {
		let i = a(e.value), o = n > 0 ? i / n * t : 0, s = t - o, c = r / t * 360 - 90, l = c + o / t * 180, u = n > 0 ? i / n * 100 : 0;
		return r += o, {
			segment: e,
			segmentLength: o,
			dashOffset: s,
			rotation: c,
			midAngle: l,
			percentage: u
		};
	});
}
function p({ loading: p, emptyMessage: m, segments: h, size: g = 180, strokeWidth: _ = 28, valueFormatter: v, percentageFormatter: y, showLegend: b = !0, "aria-label": x, className: S, ref: C, ...w }) {
	t("DonutChart", S), i("DonutChart", x);
	let T = h.map(n), [E, D] = l(null), O = T.reduce((e, t) => e + a(t.value), 0), k = Math.max(1, g), A = Math.max(1, Math.min(_, k - 1)), j = Math.max(.5, (k - A) / 2), M = f(T, 2 * Math.PI * j), N = v ?? ((e) => e.toLocaleString()), P = y ?? ((e) => `${e.toFixed(1)}%`), F = s(T.map((e) => ({
		key: e.name,
		label: e.name,
		color: e.color,
		value: N(a(e.value))
	})), "highlight"), I = E === null ? F.active : T[E]?.name, L = T.findIndex((e) => e.name === I), R = L < 0 ? null : L, z = k + 12, B = z / 2, { rootRef: V, size: H } = o(), U = H?.width ?? z;
	return p || !T.length ? /* @__PURE__ */ u("div", {
		...w,
		className: S,
		ref: C,
		children: r({
			loading: p,
			emptyMessage: m
		}, x, k)
	}) : /* @__PURE__ */ d("div", {
		ref: C,
		...w,
		className: e("flex flex-col items-center gap-4", S),
		children: [/* @__PURE__ */ d("div", {
			ref: V,
			className: "relative flex w-full justify-center",
			children: [/* @__PURE__ */ d("svg", {
				width: z,
				height: z,
				viewBox: `0 0 ${z} ${z}`,
				className: "select-none",
				onMouseLeave: () => D(null),
				onPointerLeave: () => D(null),
				role: "img",
				"aria-label": x,
				children: [
					M.map((e, t) => /* @__PURE__ */ u("circle", {
						cx: B,
						cy: B,
						r: j,
						fill: "none",
						stroke: "transparent",
						strokeWidth: A + 12 + 8,
						strokeDasharray: `${e.segmentLength} ${e.dashOffset}`,
						strokeLinecap: "butt",
						transform: `rotate(${e.rotation} ${B} ${B})`,
						onMouseEnter: () => D(t),
						onPointerEnter: () => D(t),
						onPointerDown: () => D(t),
						onFocus: () => D(t),
						onBlur: () => D(null),
						tabIndex: 0,
						role: "button",
						"aria-label": `${e.segment.name}: ${N(a(e.segment.value))} (${P(e.percentage)})`,
						className: "cursor-pointer"
					}, `hit-${e.segment.name}`)),
					M.map((e, t) => {
						let n = R === t, r = e.midAngle * Math.PI / 180, i = n ? Math.cos(r) * 6 : 0, a = n ? Math.sin(r) * 6 : 0;
						return /* @__PURE__ */ u("circle", {
							cx: B,
							cy: B,
							r: j,
							fill: "none",
							stroke: e.segment.color,
							strokeWidth: n ? A + 4 : A,
							strokeDasharray: `${e.segmentLength} ${e.dashOffset}`,
							strokeLinecap: "butt",
							transform: `translate(${i} ${a}) rotate(${e.rotation} ${B} ${B})`,
							opacity: R !== null && !n ? .5 : 1,
							style: { transition: "all 100ms ease-out" },
							className: "pointer-events-none"
						}, e.segment.name);
					}),
					/* @__PURE__ */ u("text", {
						x: B,
						y: B - 6,
						textAnchor: "middle",
						dominantBaseline: "central",
						fill: "var(--text-primary)",
						fontSize: 18,
						fontWeight: 700,
						className: "pointer-events-none",
						children: N(R === null ? O : a(M[R].segment.value))
					}),
					/* @__PURE__ */ u("text", {
						x: B,
						y: B + 12,
						textAnchor: "middle",
						dominantBaseline: "central",
						fill: "var(--text-tertiary)",
						fontSize: 10,
						className: "pointer-events-none",
						children: R === null ? "Total" : M[R].segment.name
					})
				]
			}), R !== null && (() => {
				let t = M[R], n = t.midAngle * Math.PI / 180, r = Math.cos(n), i = Math.sin(n), o = (U - z) / 2 - 6, s = Math.abs(i) < .5 && o >= 56, c = s && o < 108, l = t.segment.color, f = N(a(t.segment.value)), p = P(t.percentage), m = s ? {
					[r < 0 ? "right" : "left"]: U - o,
					top: B + i * j,
					transform: "translateY(-50%)",
					maxWidth: o
				} : {
					[i < 0 ? "top" : "bottom"]: 0,
					[r < 0 ? "left" : "right"]: Math.max(0, (U - z) / 2),
					maxWidth: "100%"
				};
				return /* @__PURE__ */ u("div", {
					className: e("ui-glass ui-glass-popover bg-bg-tertiary border-border pointer-events-none absolute z-10 rounded-md border py-1.5 shadow-lg", c ? "px-1" : "px-2.5"),
					style: m,
					children: /* @__PURE__ */ d("div", {
						className: e("flex items-center justify-center", c ? "flex-col" : "flex-wrap gap-x-2"),
						children: [/* @__PURE__ */ d("span", {
							className: "flex items-center gap-2 text-text-secondary text-xs",
							children: [!c && /* @__PURE__ */ u("span", {
								className: "h-2 w-2 shrink-0 rounded-full",
								style: { backgroundColor: l }
							}), t.segment.name]
						}), /* @__PURE__ */ d("span", {
							className: e("flex items-center", c ? "flex-col" : "gap-2"),
							children: [/* @__PURE__ */ u("span", {
								className: "text-text-primary text-xs font-semibold",
								children: f
							}), /* @__PURE__ */ d("span", {
								className: "text-text-tertiary text-2xs",
								children: [
									"(",
									p,
									")"
								]
							})]
						})]
					})
				});
			})()]
		}), b && /* @__PURE__ */ u(c, {
			label: x + " slices",
			legend: F,
			active: I,
			centered: !0
		})]
	});
}
//#endregion
export { p as DonutChart };
