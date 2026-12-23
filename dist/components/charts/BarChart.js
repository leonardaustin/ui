import { cn as e } from "../../lib/cn.js";
import { useClassNameWarning as t } from "../../lib/dev.js";
import { resolveChartColor as n } from "../../lib/seriesColors.js";
import { ChartGrid as r } from "./ChartGrid.js";
import { svgState as i } from "./ChartState.js";
import { clamp as a } from "../../lib/math.js";
import { checkChartName as o, checkChartTone as s, getPositiveValue as c, truncateChartLabel as l } from "./chartUtils.js";
import { useBarChartSize as u } from "./useChartSize.js";
import { useBarNavigation as d } from "./barChartUtils.js";
import { BarGradient as f } from "./BarGradient.js";
import { useId as ee } from "react";
import { Fragment as p, jsx as m, jsxs as h } from "react/jsx-runtime";
//#region src/components/charts/BarChart.tsx
var g = [
	1,
	.85,
	.7,
	.55,
	.45
];
function _(e, t, n, r) {
	if (e) {
		if (e.textContent = t, e.getComputedTextLength() > r) {
			let n = Array.from(t.replace(/\.\.\.$/, "")), i = 0, a = n.length;
			for (; i < a;) {
				let t = Math.ceil((i + a) / 2);
				e.textContent = n.slice(0, t).join("") + "…", e.getComputedTextLength() <= r ? i = t : a = t - 1;
			}
			e.textContent = n.slice(0, i).join("") + "…", i === 0 && e.getComputedTextLength() > r && (e.textContent = "");
		}
		if (e.textContent !== n) {
			let t = document.createElementNS(e.namespaceURI, "title");
			t.textContent = n, e.prepend(t);
		}
	}
}
function v({ gridLines: v, fillStyle: y = "solid", loading: b, emptyMessage: te, tone: x, data: S, onDatumActivate: C, height: ne, maxValue: w, valueFormatter: re, labelFormatter: ie, maxLabelLength: ae, labelWidth: oe = 160, valueWidth: se = 60, barHeight: ce = 28, gap: T = 10, "aria-label": E, className: D, ref: O, ...k }) {
	t("BarChart", D), o("BarChart", E), s("BarChart", x);
	let A = ee(), { rootRef: j, size: M, viewBoxWidth: N } = u(O), P = d(S, C, k), { hoverIndex: le, setHoverIndex: F } = P, I = S.length, L = Math.max(1, ce), R = Math.max(0, T), z = I > 0 ? I * L + Math.max(0, I - 1) * R : L, B = Math.max(1, ne ?? z), V = M?.height ?? B, H = V / z, U = L * H, W = R * H, G = Math.min(3, U / 3), K = Math.max(0, U - G * 2), q = w === void 0 ? Math.max(...S.map((e) => c(e.value)), 1) : Math.max(c(w), 1), J = Math.max(0, oe), Y = J + Math.max(0, se), X = Math.min(Y, N * .6), Z = Y > 0 ? J / Y * X : 0, Q = N - X, ue = re ?? ((e) => e.toLocaleString());
	if (b || !S.length) return i({
		loading: b,
		emptyMessage: te
	}, E, B, /* @__PURE__ */ m("svg", {
		...k,
		ref: j,
		className: D
	}));
	let $ = n({ tone: x });
	return /* @__PURE__ */ h("svg", {
		ref: j,
		...k,
		width: "100%",
		height: M && B,
		viewBox: `0 0 ${N} ${V}`,
		className: e("select-none", D),
		...P.chartProps,
		"aria-label": E,
		children: [
			y === "gradient" && /* @__PURE__ */ m("defs", { children: /* @__PURE__ */ m(f, {
				id: A,
				color: $,
				horizontal: !0
			}) }),
			v && /* @__PURE__ */ m(r, {
				gridLines: v,
				left: Z,
				right: Z + Q,
				top: 0,
				bottom: V,
				x: [
					.25,
					.5,
					.75
				].map((e) => Z + e * Q),
				y: Array.from({ length: I - 1 }, (e, t) => (t + 1) * (U + W) - W / 2)
			}),
			S.map((e, t) => {
				let n = t * (U + W), r = q > 0 ? a(c(e.value), 0, q) / q * Q : 0, i = le === t, o = ie?.(e.label, e, t) ?? e.label, s = l(o, ae), u = s !== o, d = ue(e.value);
				return /* @__PURE__ */ h("g", {
					...P.barProps(t),
					onMouseEnter: () => F(t),
					onMouseLeave: () => F(null),
					onPointerEnter: () => F(t),
					onPointerDown: () => F(t),
					onPointerLeave: () => F(null),
					onFocus: () => F(t),
					onBlur: () => F(null),
					className: C ? "cursor-pointer" : void 0,
					"aria-label": `${o}: ${d}`,
					children: [
						/* @__PURE__ */ m("rect", {
							x: 0,
							y: n,
							width: N,
							height: U,
							fill: "transparent"
						}),
						/* @__PURE__ */ m("text", {
							x: 0,
							y: n + U / 2,
							dominantBaseline: "central",
							fill: i ? "var(--text-primary)" : "var(--text-secondary)",
							fontSize: 11,
							fontWeight: i ? 600 : 400,
							style: { transition: "all 150ms" },
							children: M && X < Y ? /* @__PURE__ */ m("tspan", { ref: (e) => _(e, s, o, Z - 4) }) : /* @__PURE__ */ h(p, { children: [u && /* @__PURE__ */ m("title", { children: o }), s] })
						}),
						/* @__PURE__ */ m("rect", {
							x: Z,
							y: n + G,
							width: Q,
							height: K,
							fill: "var(--border)",
							rx: 6,
							opacity: .5
						}),
						/* @__PURE__ */ m("rect", {
							x: Z,
							y: n + G,
							width: r,
							height: K,
							fill: y === "gradient" && !i ? `url(#${A})` : $,
							rx: 6,
							opacity: i ? 1 : g[t % g.length],
							style: { transition: "all 150ms" }
						}),
						/* @__PURE__ */ m("text", {
							x: N,
							y: n + U / 2,
							dominantBaseline: "central",
							textAnchor: "end",
							fill: "var(--text-primary)",
							fontSize: 11,
							fontWeight: 600,
							children: d
						})
					]
				}, e.label);
			})
		]
	});
}
//#endregion
export { v as BarChart };
