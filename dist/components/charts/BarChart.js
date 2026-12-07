import { cn as e } from "../../lib/cn.js";
import { clamp as t } from "../../lib/math.js";
import { getPositiveValue as n, truncateChartLabel as r } from "./chartUtils.js";
import { useBarChartSize as i } from "./useChartSize.js";
import { useBarNavigation as a } from "./barChartUtils.js";
import { Fragment as o, jsx as s, jsxs as c } from "react/jsx-runtime";
//#region src/components/charts/BarChart.tsx
var l = [
	1,
	.85,
	.7,
	.55,
	.45
];
function u(e, t, n, r) {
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
function d({ data: d, onDatumActivate: f, height: p, maxValue: m, valueFormatter: h, labelFormatter: g, maxLabelLength: _, labelWidth: v = 160, valueWidth: y = 60, barHeight: b = 28, gap: x = 10, "aria-label": S = "Horizontal bar chart", className: C, ref: w, ...T }) {
	let { rootRef: E, size: D, viewBoxWidth: O } = i(w), k = a(d, f, T), { hoverIndex: A, setHoverIndex: j } = k, M = d.length, N = Math.max(1, b), P = Math.max(0, x), F = M > 0 ? M * N + Math.max(0, M - 1) * P : N, I = Math.max(1, p ?? F), L = D?.height ?? I, R = L / F, z = N * R, B = P * R, V = Math.min(3, z / 3), H = Math.max(0, z - V * 2), U = m === void 0 ? Math.max(...d.map((e) => n(e.value)), 1) : Math.max(n(m), 1), W = Math.max(0, v), G = W + Math.max(0, y), K = Math.min(G, O * .6), q = G > 0 ? W / G * K : 0, J = O - K, Y = h ?? ((e) => e.toLocaleString());
	return /* @__PURE__ */ s("svg", {
		ref: E,
		...T,
		width: "100%",
		height: D && I,
		viewBox: `0 0 ${O} ${L}`,
		className: e("select-none", C),
		...k.chartProps,
		"aria-label": S,
		children: d.map((e, i) => {
			let a = i * (z + B), d = U > 0 ? t(n(e.value), 0, U) / U * J : 0, p = A === i, m = g?.(e.label, e, i) ?? e.label, h = r(m, _), v = h !== m, y = Y(e.value);
			return /* @__PURE__ */ c("g", {
				...k.barProps(i),
				onMouseEnter: () => j(i),
				onMouseLeave: () => j(null),
				onPointerEnter: () => j(i),
				onPointerDown: () => j(i),
				onPointerLeave: () => j(null),
				onFocus: () => j(i),
				onBlur: () => j(null),
				className: f ? "cursor-pointer" : void 0,
				"aria-label": `${m}: ${y}`,
				children: [
					/* @__PURE__ */ s("rect", {
						x: 0,
						y: a,
						width: O,
						height: z,
						fill: "transparent"
					}),
					/* @__PURE__ */ s("text", {
						x: 0,
						y: a + z / 2,
						dominantBaseline: "central",
						fill: p ? "var(--text-primary)" : "var(--text-secondary)",
						fontSize: 11,
						fontWeight: p ? 600 : 400,
						style: { transition: "all 150ms" },
						children: D && K < G ? /* @__PURE__ */ s("tspan", { ref: (e) => u(e, h, m, q - 4) }) : /* @__PURE__ */ c(o, { children: [v && /* @__PURE__ */ s("title", { children: m }), h] })
					}),
					/* @__PURE__ */ s("rect", {
						x: q,
						y: a + V,
						width: J,
						height: H,
						fill: "var(--border)",
						rx: 6,
						opacity: .5
					}),
					/* @__PURE__ */ s("rect", {
						x: q,
						y: a + V,
						width: d,
						height: H,
						fill: "var(--accent)",
						rx: 6,
						opacity: p ? 1 : l[i % l.length],
						style: { transition: "all 150ms" }
					}),
					/* @__PURE__ */ s("text", {
						x: O,
						y: a + z / 2,
						dominantBaseline: "central",
						textAnchor: "end",
						fill: "var(--text-primary)",
						fontSize: 11,
						fontWeight: 600,
						children: y
					})
				]
			}, e.label);
		})
	});
}
//#endregion
export { d as BarChart };
