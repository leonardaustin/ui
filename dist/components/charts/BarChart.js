import { cn as e } from "../../lib/cn.js";
import { clamp as t } from "../../lib/math.js";
import { getPositiveValue as n, truncateChartLabel as r } from "./chartUtils.js";
import { useBarChartSize as i } from "./useChartSize.js";
import { getBarActivationProps as a } from "./barChartUtils.js";
import { useState as o } from "react";
import { Fragment as s, jsx as c, jsxs as l } from "react/jsx-runtime";
//#region src/components/charts/BarChart.tsx
var u = [
	1,
	.85,
	.7,
	.55,
	.45
];
function d(e, t, n, r) {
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
function f({ data: f, onDatumActivate: p, height: m, maxValue: h, valueFormatter: g, labelFormatter: _, maxLabelLength: v, labelWidth: y = 160, valueWidth: b = 60, barHeight: x = 28, gap: S = 10, "aria-label": C = "Horizontal bar chart", className: w, ref: T, ...E }) {
	let { rootRef: D, size: O, viewBoxWidth: k } = i(T), [A, j] = o(null), M = f.length, N = Math.max(1, x), P = Math.max(0, S), F = M > 0 ? M * N + Math.max(0, M - 1) * P : N, I = Math.max(1, m ?? F), L = O?.height ?? I, R = L / F, z = N * R, B = P * R, V = Math.min(3, z / 3), H = Math.max(0, z - V * 2), U = h === void 0 ? Math.max(...f.map((e) => n(e.value)), 1) : Math.max(n(h), 1), W = Math.max(0, y), G = W + Math.max(0, b), K = Math.min(G, k * .6), q = G > 0 ? W / G * K : 0, J = k - K, Y = g ?? ((e) => e.toLocaleString());
	return /* @__PURE__ */ c("svg", {
		ref: D,
		...E,
		width: "100%",
		height: O && I,
		viewBox: `0 0 ${k} ${L}`,
		className: e("select-none", w),
		role: p ? "group" : "img",
		"aria-label": C,
		children: f.map((e, i) => {
			let o = i * (z + B), f = U > 0 ? t(n(e.value), 0, U) / U * J : 0, m = A === i, h = _?.(e.label, e, i) ?? e.label, g = r(h, v), y = g !== h, b = Y(e.value);
			return /* @__PURE__ */ l("g", {
				...a(p, e, i),
				onMouseEnter: () => j(i),
				onMouseLeave: () => j(null),
				onPointerEnter: () => j(i),
				onPointerDown: () => j(i),
				onPointerLeave: () => j(null),
				onFocus: () => j(i),
				onBlur: () => j(null),
				className: "cursor-pointer",
				tabIndex: 0,
				role: "button",
				"aria-label": `${h}: ${b}`,
				children: [
					/* @__PURE__ */ c("rect", {
						x: 0,
						y: o,
						width: k,
						height: z,
						fill: "transparent"
					}),
					/* @__PURE__ */ c("text", {
						x: 0,
						y: o + z / 2,
						dominantBaseline: "central",
						fill: m ? "var(--text-primary)" : "var(--text-secondary)",
						fontSize: 11,
						fontWeight: m ? 600 : 400,
						style: { transition: "all 150ms" },
						children: O && K < G ? /* @__PURE__ */ c("tspan", { ref: (e) => d(e, g, h, q - 4) }) : /* @__PURE__ */ l(s, { children: [y && /* @__PURE__ */ c("title", { children: h }), g] })
					}),
					/* @__PURE__ */ c("rect", {
						x: q,
						y: o + V,
						width: J,
						height: H,
						fill: "var(--border)",
						rx: 6,
						opacity: .5
					}),
					/* @__PURE__ */ c("rect", {
						x: q,
						y: o + V,
						width: f,
						height: H,
						fill: "var(--accent)",
						rx: 6,
						opacity: m ? 1 : u[i % u.length],
						style: { transition: "all 150ms" }
					}),
					/* @__PURE__ */ c("text", {
						x: k,
						y: o + z / 2,
						dominantBaseline: "central",
						textAnchor: "end",
						fill: "var(--text-primary)",
						fontSize: 11,
						fontWeight: 600,
						children: b
					})
				]
			}, e.label);
		})
	});
}
//#endregion
export { f as BarChart };
