import { cn as e } from "../../lib/cn.js";
import { useClassNameWarning as t } from "../../lib/dev.js";
import { resolveChartColor as n } from "../../lib/seriesColors.js";
import { svgState as r } from "./ChartState.js";
import { clamp as i } from "../../lib/math.js";
import { checkChartName as a, checkChartTone as o, getPositiveValue as s, truncateChartLabel as c } from "./chartUtils.js";
import { useBarChartSize as l } from "./useChartSize.js";
import { useBarNavigation as u } from "./barChartUtils.js";
import { Fragment as d, jsx as f, jsxs as p } from "react/jsx-runtime";
//#region src/components/charts/BarChart.tsx
var m = [
	1,
	.85,
	.7,
	.55,
	.45
];
function ee(e, t, n, r) {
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
function h({ loading: h, emptyMessage: g, tone: _, data: v, onDatumActivate: y, height: b, maxValue: x, valueFormatter: S, labelFormatter: C, maxLabelLength: w, labelWidth: T = 160, valueWidth: te = 60, barHeight: ne = 28, gap: E = 10, "aria-label": D, className: O, ref: k, ...A }) {
	t("BarChart", O), a("BarChart", D), o("BarChart", _);
	let { rootRef: j, size: M, viewBoxWidth: N } = l(k), P = u(v, y, A), { hoverIndex: F, setHoverIndex: I } = P, L = v.length, R = Math.max(1, ne), z = Math.max(0, E), B = L > 0 ? L * R + Math.max(0, L - 1) * z : R, V = Math.max(1, b ?? B), H = M?.height ?? V, U = H / B, W = R * U, G = z * U, K = Math.min(3, W / 3), q = Math.max(0, W - K * 2), J = x === void 0 ? Math.max(...v.map((e) => s(e.value)), 1) : Math.max(s(x), 1), Y = Math.max(0, T), X = Y + Math.max(0, te), Z = Math.min(X, N * .6), Q = X > 0 ? Y / X * Z : 0, $ = N - Z, re = S ?? ((e) => e.toLocaleString());
	if (h || !v.length) return r({
		loading: h,
		emptyMessage: g
	}, D, V, /* @__PURE__ */ f("svg", {
		...A,
		ref: j,
		className: O
	}));
	let ie = n({ tone: _ });
	return /* @__PURE__ */ f("svg", {
		ref: j,
		...A,
		width: "100%",
		height: M && V,
		viewBox: `0 0 ${N} ${H}`,
		className: e("select-none", O),
		...P.chartProps,
		"aria-label": D,
		children: v.map((e, t) => {
			let n = t * (W + G), r = J > 0 ? i(s(e.value), 0, J) / J * $ : 0, a = F === t, o = C?.(e.label, e, t) ?? e.label, l = c(o, w), u = l !== o, h = re(e.value);
			return /* @__PURE__ */ p("g", {
				...P.barProps(t),
				onMouseEnter: () => I(t),
				onMouseLeave: () => I(null),
				onPointerEnter: () => I(t),
				onPointerDown: () => I(t),
				onPointerLeave: () => I(null),
				onFocus: () => I(t),
				onBlur: () => I(null),
				className: y ? "cursor-pointer" : void 0,
				"aria-label": `${o}: ${h}`,
				children: [
					/* @__PURE__ */ f("rect", {
						x: 0,
						y: n,
						width: N,
						height: W,
						fill: "transparent"
					}),
					/* @__PURE__ */ f("text", {
						x: 0,
						y: n + W / 2,
						dominantBaseline: "central",
						fill: a ? "var(--text-primary)" : "var(--text-secondary)",
						fontSize: 11,
						fontWeight: a ? 600 : 400,
						style: { transition: "all 150ms" },
						children: M && Z < X ? /* @__PURE__ */ f("tspan", { ref: (e) => ee(e, l, o, Q - 4) }) : /* @__PURE__ */ p(d, { children: [u && /* @__PURE__ */ f("title", { children: o }), l] })
					}),
					/* @__PURE__ */ f("rect", {
						x: Q,
						y: n + K,
						width: $,
						height: q,
						fill: "var(--border)",
						rx: 6,
						opacity: .5
					}),
					/* @__PURE__ */ f("rect", {
						x: Q,
						y: n + K,
						width: r,
						height: q,
						fill: ie,
						rx: 6,
						opacity: a ? 1 : m[t % m.length],
						style: { transition: "all 150ms" }
					}),
					/* @__PURE__ */ f("text", {
						x: N,
						y: n + W / 2,
						dominantBaseline: "central",
						textAnchor: "end",
						fill: "var(--text-primary)",
						fontSize: 11,
						fontWeight: 600,
						children: h
					})
				]
			}, e.label);
		})
	});
}
//#endregion
export { h as BarChart };
