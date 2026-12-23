import { resolveChartColor as e } from "../../lib/seriesColors.js";
import { clamp as t } from "../../lib/math.js";
import { checkAxes as n } from "./chartUtils.js";
import { getBarAxisLayout as r } from "./barChartUtils.js";
import { useChartLegend as i } from "./legend.js";
import { axes as a, extent as o, fitText as s, tickFormatter as c, ticks as l, usePlot as u } from "./plot.js";
import { PlotAxes as d, PlotTip as f } from "./PlotElements.js";
import { jsx as p, jsxs as m } from "react/jsx-runtime";
//#region src/components/charts/BarLineChart.tsx
function h(e, t) {
	let n = Number(e[t]);
	return Number.isFinite(n) ? n : 0;
}
function g(e, n) {
	let [r, i] = o([0, ...e]);
	if (r === 0 || i === 0) return l(r, i, n);
	let a = t(Math.round(-r / (i - r) * n), 1, n - 1), s = n - a, c = Math.max(-r / a, i / s);
	return l(-a * c, s * c, n);
}
function _({ data: t, bar: _, line: v, barValueFormatter: y, lineValueFormatter: b, xLabel: x, yLabel: S, ...C }) {
	n("BarLineChart", x, S);
	let w = i(), T = !w?.hidden.has(_.key), E = !w?.hidden.has(v.key), D = t.map((e) => ({
		date: e.date,
		bar: h(e, _.key),
		line: h(e, v.key)
	})), O = u(D, "BarLineChart", C);
	if (O.state) return O.state;
	let k = O.height < 125 ? 2 : 4, A = (e, t) => a(O.width, O.height, [], e, t ?? c(e), 0, {
		xLabel: x,
		yLabel: S
	}), j = A(g(D.map((e) => e.bar), k), y), [M, N] = o(D.map((e) => e.line)), P = A(l(M, N, k), b), { top: F, bottom: I } = j, { left: L, plotWidth: R, indices: z } = r(D.map((e) => e.date), 6, O.width, {
		left: j.left,
		right: P.left
	}), B = L + R, V = R / D.length, H = V * .7, U = (e) => L + V * (e + .5), W = Array.from(z, (e) => ({
		x: U(e),
		label: s(D[e].date, 2 * Math.min(U(e), O.width - U(e)) - 2, 10)
	})), G = T ? j.yTicks : j.yTicks.map(({ y: e }) => ({
		y: e,
		label: ""
	})), K = j.y(0), q = (e) => P.y(D[e].line), J = (e) => [
		D[e].date,
		...T ? [_.label + " · " + (y ?? String)(D[e].bar)] : [],
		...E ? [v.label + " · " + (b ?? String)(D[e].line)] : []
	], Y = O.active, X = w?.byKey.get(_.key)?.color ?? e(_, 0), Z = w?.byKey.get(v.key)?.color ?? e(v, 1);
	function Q(e, t) {
		let n = e.currentTarget.getScreenCTM();
		if (!n || !w) return;
		let r = new DOMPoint(e.clientX, e.clientY).matrixTransform(n.inverse()), i = r.x - U(t), a = r.y - q(t), o = t + Math.sign(i), s = D[o] ? Math.abs(a - Math.abs(i / V) * (q(o) - q(t))) : Math.hypot(i, a), c = j.y(D[t].bar), l = Math.abs(i) <= H / 2 && r.y >= Math.min(K, c) && r.y <= Math.max(K, c);
		w.setHighlight(E && s < 6 ? v.key : T && l ? _.key : null);
	}
	return /* @__PURE__ */ m("svg", {
		...O.svg,
		children: [
			(x || S) && /* @__PURE__ */ p("desc", { children: [x, S].filter(Boolean).join(" · ") }),
			/* @__PURE__ */ p(d, { scale: {
				...j,
				left: L,
				right: B,
				xTicks: W,
				yTicks: G
			} }),
			T && /* @__PURE__ */ m("g", {
				"aria-hidden": "true",
				children: [/* @__PURE__ */ p("line", {
					x1: L,
					x2: B,
					y1: K,
					y2: K,
					stroke: "var(--text-secondary)"
				}), /* @__PURE__ */ p("g", {
					opacity: w?.dimmed(_.key) ? .15 : _.opacity,
					children: D.map((e, t) => /* @__PURE__ */ p("rect", {
						x: U(t) - H / 2,
						y: Math.min(K, j.y(e.bar)),
						width: H,
						height: Math.abs(j.y(e.bar) - K),
						fill: X,
						fillOpacity: Y === t ? 1 : .75
					}, t))
				})]
			}),
			E && /* @__PURE__ */ m("g", {
				"aria-hidden": "true",
				fill: "var(--text-tertiary)",
				fontSize: 10,
				children: [P.yTicks.map(({ y: e, label: t }, n) => /* @__PURE__ */ p("text", {
					x: B + 8,
					y: e + 3,
					children: t
				}, n)), /* @__PURE__ */ m("g", {
					opacity: w?.dimmed(v.key) ? .15 : v.opacity,
					children: [/* @__PURE__ */ p("polyline", {
						points: D.map((e, t) => [U(t), q(t)].join(",")).join(" "),
						stroke: Z,
						strokeWidth: 2,
						strokeLinejoin: "round",
						fill: "none"
					}), (Y !== null || D.length === 1) && /* @__PURE__ */ p("circle", {
						cx: U(Y ?? 0),
						cy: q(Y ?? 0),
						r: 4,
						fill: Z,
						stroke: "var(--bg-card)",
						strokeWidth: 1.5
					})]
				})]
			}),
			D.map((e, t) => /* @__PURE__ */ p("g", {
				...O.option(t, J(t).join(", ")),
				children: /* @__PURE__ */ p("rect", {
					x: L + t * V,
					width: V,
					y: F - 6,
					height: I - F + 12,
					fill: "transparent",
					onPointerMove: w ? (e) => Q(e, t) : void 0,
					onPointerLeave: () => w?.setHighlight(null)
				})
			}, t)),
			Y !== null && /* @__PURE__ */ p(f, {
				plot: O,
				x: U(Y),
				y: F,
				lines: J(Y),
				colors: [
					void 0,
					...T ? [X] : [],
					...E ? [Z] : []
				]
			})
		]
	});
}
//#endregion
export { _ as BarLineChart };
