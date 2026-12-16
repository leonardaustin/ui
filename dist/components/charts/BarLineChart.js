import { clamp as e } from "../../lib/math.js";
import { resolveChartColor as t } from "./chartUtils.js";
import { getBarAxisLayout as n } from "./barChartUtils.js";
import { useChartLegend as r } from "./legend.js";
import { axes as i, extent as a, fitText as o, tickFormatter as s, ticks as c, usePlot as l } from "./plot.js";
import { PlotAxes as u, PlotEmpty as d, PlotTip as f } from "./PlotElements.js";
import { jsx as p, jsxs as m } from "react/jsx-runtime";
//#region src/components/charts/BarLineChart.tsx
function h(e, t) {
	let n = Number(e[t]);
	return Number.isFinite(n) ? n : 0;
}
function g(t, n) {
	let [r, i] = a([0, ...t]);
	if (r === 0 || i === 0) return c(r, i, n);
	let o = e(Math.round(-r / (i - r) * n), 1, n - 1), s = n - o, l = Math.max(-r / o, i / s);
	return c(-o * l, s * l, n);
}
function _({ data: e, bar: _, line: v, barValueFormatter: y, lineValueFormatter: b, ...x }) {
	let S = r(), C = !S?.hidden.has(_.key), w = !S?.hidden.has(v.key), T = e.map((e) => ({
		date: e.date,
		bar: h(e, _.key),
		line: h(e, v.key)
	})), E = l(T, "Bar and line chart", x);
	if (!T.length) return /* @__PURE__ */ p("svg", {
		...E.svg,
		children: /* @__PURE__ */ p(d, {})
	});
	let D = E.height < 125 ? 2 : 4, O = (e, t) => i(E.width, E.height, [], e, t ?? s(e)), k = O(g(T.map((e) => e.bar), D), y), [A, j] = a(T.map((e) => e.line)), M = O(c(A, j, D), b), { top: N, bottom: P } = k, { left: F, plotWidth: I, indices: L } = n(T.map((e) => e.date), 6, E.width, {
		left: k.left,
		right: M.left
	}), R = F + I, z = I / T.length, B = z * .7, V = (e) => F + z * (e + .5), H = Array.from(L, (e) => ({
		x: V(e),
		label: o(T[e].date, 2 * Math.min(V(e), E.width - V(e)) - 2, 10)
	})), U = C ? k.yTicks : k.yTicks.map(({ y: e }) => ({
		y: e,
		label: ""
	})), W = k.y(0), G = (e) => M.y(T[e].line), K = (e) => [
		T[e].date,
		...C ? [_.label + " · " + (y ?? String)(T[e].bar)] : [],
		...w ? [v.label + " · " + (b ?? String)(T[e].line)] : []
	], q = E.active, J = t(v.color);
	function Y(e, t) {
		let n = e.currentTarget.getScreenCTM();
		if (!n || !S) return;
		let r = new DOMPoint(e.clientX, e.clientY).matrixTransform(n.inverse()), i = r.x - V(t), a = r.y - G(t), o = t + Math.sign(i), s = T[o] ? Math.abs(a - Math.abs(i / z) * (G(o) - G(t))) : Math.hypot(i, a), c = k.y(T[t].bar), l = Math.abs(i) <= B / 2 && r.y >= Math.min(W, c) && r.y <= Math.max(W, c);
		S.setHighlight(w && s < 6 ? v.key : C && l ? _.key : null);
	}
	return /* @__PURE__ */ m("svg", {
		...E.svg,
		children: [
			/* @__PURE__ */ p(u, { scale: {
				...k,
				left: F,
				right: R,
				xTicks: H,
				yTicks: U
			} }),
			C && /* @__PURE__ */ m("g", {
				"aria-hidden": "true",
				children: [/* @__PURE__ */ p("line", {
					x1: F,
					x2: R,
					y1: W,
					y2: W,
					stroke: "var(--text-secondary)"
				}), /* @__PURE__ */ p("g", {
					opacity: S?.dimmed(_.key) ? .15 : _.opacity,
					children: T.map((e, n) => /* @__PURE__ */ p("rect", {
						x: V(n) - B / 2,
						y: Math.min(W, k.y(e.bar)),
						width: B,
						height: Math.abs(k.y(e.bar) - W),
						fill: t(_.color),
						fillOpacity: q === n ? 1 : .75
					}, n))
				})]
			}),
			w && /* @__PURE__ */ m("g", {
				"aria-hidden": "true",
				fill: "var(--text-tertiary)",
				fontSize: 10,
				children: [M.yTicks.map(({ y: e, label: t }, n) => /* @__PURE__ */ p("text", {
					x: R + 8,
					y: e + 3,
					children: t
				}, n)), /* @__PURE__ */ m("g", {
					opacity: S?.dimmed(v.key) ? .15 : v.opacity,
					children: [/* @__PURE__ */ p("polyline", {
						points: T.map((e, t) => [V(t), G(t)].join(",")).join(" "),
						stroke: J,
						strokeWidth: 2,
						strokeLinejoin: "round",
						fill: "none"
					}), (q !== null || T.length === 1) && /* @__PURE__ */ p("circle", {
						cx: V(q ?? 0),
						cy: G(q ?? 0),
						r: 4,
						fill: J,
						stroke: "var(--bg-card)",
						strokeWidth: 1.5
					})]
				})]
			}),
			T.map((e, t) => /* @__PURE__ */ p("g", {
				...E.option(t, K(t).join(", ")),
				children: /* @__PURE__ */ p("rect", {
					x: F + t * z,
					width: z,
					y: N - 6,
					height: P - N + 12,
					fill: "transparent",
					onPointerMove: S ? (e) => Y(e, t) : void 0,
					onPointerLeave: () => S?.setHighlight(null)
				})
			}, t)),
			q !== null && /* @__PURE__ */ p(f, {
				plot: E,
				x: V(q),
				y: N,
				lines: K(q)
			})
		]
	});
}
//#endregion
export { _ as BarLineChart };
