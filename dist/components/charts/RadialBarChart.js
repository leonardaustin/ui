import { cn as e } from "../../lib/cn.js";
import { clamp as t } from "../../lib/math.js";
import { estimateTooltipWidth as n, getFloatingTooltipStyle as r, getPositiveValue as i, resolveChartColor as a } from "./chartUtils.js";
import { useLegendState as o } from "./legend.js";
import { LegendKeys as s } from "./LegendKeys.js";
import { useRef as c, useState as l } from "react";
import { jsx as u, jsxs as d } from "react/jsx-runtime";
//#region src/components/charts/RadialBarChart.tsx
function f({ segments: f, size: p = 200, strokeWidth: m = 14, gap: h = 6, valueFormatter: g, percentageFormatter: _, showLegend: v = !0, "aria-label": y = "Radial bar chart", className: b, ref: x, ...S }) {
	let [C, w] = l(null), [T, E] = l({
		x: 0,
		y: 0
	}), D = c(null), O = Math.max(1, p), k = Math.max(1, Math.min(m, O)), A = Math.max(0, h), j = O / 2, M = Math.max(0, (O - 40) / 2), N = g ?? String, P = _ ?? ((e) => `${Math.round(e)}%`), F = o(f.map((e) => ({
		key: e.label,
		label: e.label,
		color: e.color,
		value: P(W(e))
	})), "toggle"), I = f.filter((e) => !F.hidden.has(e.label)), L = C === null ? F.active : I[C]?.label, R = I.findIndex((e) => e.label === L), z = R < 0 ? null : R, B = I.reduce((e, t, n) => M - n * (k + A) > 0 ? n : e, -1);
	function V(e) {
		let t = D.current?.getBoundingClientRect();
		t && E({
			x: e.clientX - t.left,
			y: e.clientY - t.top
		});
	}
	function H(e) {
		E({
			x: j,
			y: j
		}), w(e);
	}
	function U(e) {
		let n = i(e.max);
		return n <= 0 ? 0 : t(i(e.value) / n, 0, 1);
	}
	function W(e) {
		return U(e) * 100;
	}
	return /* @__PURE__ */ d("div", {
		ref: x,
		...S,
		className: e("flex flex-col items-center gap-4", b),
		children: [/* @__PURE__ */ d("div", {
			className: "relative",
			ref: D,
			onPointerMove: V,
			children: [/* @__PURE__ */ d("svg", {
				width: O,
				height: O,
				viewBox: `0 0 ${O} ${O}`,
				className: "select-none",
				role: "img",
				"aria-label": y,
				children: [I.map((e, t) => {
					let n = M - t * (k + A);
					if (n <= 0) return null;
					let r = 2 * Math.PI * n, i = r * U(e), o = r - i, s = a(e.color), c = z === t, l = W(e);
					return /* @__PURE__ */ d("g", {
						onMouseEnter: () => w(t),
						onMouseLeave: () => w(null),
						onPointerEnter: () => w(t),
						onPointerDown: () => w(t),
						onPointerLeave: () => w(null),
						onFocus: () => H(t),
						onBlur: () => w(null),
						className: "cursor-pointer",
						tabIndex: 0,
						role: "button",
						"aria-label": `${e.label}: ${P(l)} (${N(e.value)}/${N(e.max)})`,
						children: [/* @__PURE__ */ u("circle", {
							cx: j,
							cy: j,
							r: n,
							fill: "none",
							stroke: "var(--border)",
							strokeWidth: k,
							opacity: .3
						}), /* @__PURE__ */ u("circle", {
							cx: j,
							cy: j,
							r: n,
							fill: "none",
							stroke: s,
							strokeWidth: c ? k + 4 : k,
							strokeDasharray: `${i} ${o}`,
							strokeLinecap: "round",
							transform: `rotate(-90 ${j} ${j})`,
							opacity: z !== null && !c ? .4 : 1,
							className: "pointer-events-none",
							style: { transition: "all 100ms ease-out" }
						})]
					}, e.label);
				}), B >= 0 && (() => {
					let e = M - B * (k + A) - k / 2;
					return /* @__PURE__ */ u("circle", {
						cx: j,
						cy: j,
						r: Math.max(0, e),
						fill: "transparent",
						onMouseEnter: () => w(B),
						onMouseLeave: () => w(null),
						onPointerEnter: () => w(B),
						onPointerDown: () => w(B),
						onPointerLeave: () => w(null),
						onFocus: () => H(B),
						onBlur: () => w(null),
						tabIndex: 0,
						role: "button",
						"aria-label": `${I[B].label}: ${P(W(I[B]))}`,
						className: "cursor-pointer"
					});
				})()]
			}), z !== null && C !== null && (() => {
				let e = I[z];
				if (!e) return null;
				let t = W(e), i = a(e.color), o = P(t), s = `${N(e.value)}/${N(e.max)}`;
				return /* @__PURE__ */ u("div", {
					className: "ui-glass ui-glass-popover bg-bg-tertiary border-border pointer-events-none absolute z-10 rounded-md border px-2.5 py-1.5 shadow-lg",
					style: r({
						anchorX: T.x,
						anchorY: T.y,
						boundsHeight: O,
						boundsWidth: O,
						height: 30,
						margin: 4,
						offset: 8,
						width: n([`${e.label} ${o} ${s}`], {
							maxWidth: 220,
							minWidth: 112
						})
					}),
					children: /* @__PURE__ */ d("div", {
						className: "flex items-center gap-2",
						children: [
							/* @__PURE__ */ u("span", {
								className: "h-2 w-2 shrink-0 rounded-full",
								style: { backgroundColor: i }
							}),
							/* @__PURE__ */ u("span", {
								className: "text-text-secondary text-xs whitespace-nowrap",
								children: e.label
							}),
							/* @__PURE__ */ u("span", {
								className: "text-text-primary text-xs font-semibold",
								children: o
							}),
							/* @__PURE__ */ d("span", {
								className: "text-text-tertiary text-2xs",
								children: [
									"(",
									s,
									")"
								]
							})
						]
					})
				});
			})()]
		}), v && /* @__PURE__ */ u(s, {
			label: y + " rings",
			legend: F,
			active: L,
			centered: !0
		})]
	});
}
//#endregion
export { f as RadialBarChart };
