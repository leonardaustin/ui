import { resolveChartColor as e } from "../../lib/seriesColors.js";
import { getPositiveValue as t } from "./chartUtils.js";
import { useChartLegend as n } from "./legend.js";
import { axes as r, extent as i, tickFormatter as a, ticks as o, usePlot as s } from "./plot.js";
import { PlotAxes as c, PlotTip as l } from "./PlotElements.js";
import { jsx as u, jsxs as d } from "react/jsx-runtime";
//#region src/components/charts/SeriesChart.tsx
function f({ gridLines: f, data: p, series: m, valueFormatter: h, stacked: g = !1, startAtZero: _ = !1, ...v }) {
	let y = n(), b = m.map((t, n) => ({
		...t,
		color: y?.byKey.get(t.key)?.color ?? e(t, n)
	})).filter((e) => !y?.hidden.has(e.key)), x = (e) => e.length ? p.map((n) => {
		let r = 0, i = e.map(({ key: e }) => {
			let i = Number(n[e]), a = g ? t(i) : Number.isFinite(i) ? i : 0, o = r;
			return g && (r += a), {
				value: a,
				base: o,
				top: o + a
			};
		});
		return {
			date: n.date,
			points: i,
			total: r
		};
	}) : [], S = x(b), C = s(S, g ? "StackedAreaChart" : "LineChart", v);
	if (C.state) return C.state;
	let [w, T] = i((y?.preserveDomain && y.filtered ? x(m) : S).flatMap((e) => e.points.map((e) => e.top)).concat(g || _ ? [0] : [])), E = C.height < 125 ? 2 : 4, D = g || _ && w >= 0 ? 0 : w, O = o(D, D === 0 && T >= E && Number.isInteger(T) ? Math.ceil(T / E) * E : T, E), k = h ?? String, A = r(C.width, C.height, S.map((e) => e.date), O, h ?? a(O)), { y: j, top: M, bottom: N } = A, P = (e) => A.x(S.length === 1 ? .5 : e / (S.length - 1)), F = (e) => [
		S[e].date,
		...b.map((t, n) => t.label + " · " + k(S[e].points[n].value)),
		...g ? ["Total · " + k(S[e].total)] : []
	], I = C.active;
	function L(e) {
		let t = e.currentTarget.getScreenCTM();
		if (!t || !y) return;
		let n = new DOMPoint(e.clientX, e.clientY).matrixTransform(t.inverse()), r = Math.max(0, Math.min(S.length - 1, (n.x - A.left) / (A.right - A.left) * (S.length - 1))), i = Math.floor(r), a = Math.ceil(r), o = 8, s = null;
		b.forEach((e, t) => {
			let c = S[i].points[t], l = S[a].points[t], u = j(c.top + (l.top - c.top) * (r - i)), d = j(c.base + (l.base - c.base) * (r - i)), f = Math.abs(u - n.y);
			(g ? n.y >= u && n.y <= d : f < o) && (o = f, s = e.key);
		}), y.setHighlight(s);
	}
	return /* @__PURE__ */ d("svg", {
		...C.svg,
		children: [
			/* @__PURE__ */ u(c, {
				scale: A,
				gridLines: f
			}),
			b.map((e, t) => {
				let n = e.color, r = S.map((e, n) => [P(n), j(e.points[t].top)].join(",")), i = g ? S.map((e, n) => [P(n), j(e.points[t].base)].join(",")).reverse() : [];
				return /* @__PURE__ */ d("g", {
					className: "transition-opacity duration-[100ms]",
					opacity: y?.dimmed(e.key) ? .15 : e.opacity,
					"aria-hidden": "true",
					children: [
						g && /* @__PURE__ */ u("polygon", {
							points: [...r, ...i].join(" "),
							fill: n,
							fillOpacity: .4
						}),
						/* @__PURE__ */ u("polyline", {
							points: r.join(" "),
							stroke: n,
							strokeWidth: 2,
							strokeLinejoin: "round",
							fill: "none"
						}),
						(I !== null || S.length === 1) && /* @__PURE__ */ u("circle", {
							cx: P(I ?? 0),
							cy: j(S[I ?? 0].points[t].top),
							r: 4,
							fill: n,
							stroke: "var(--bg-card)",
							strokeWidth: 1.5
						})
					]
				}, e.key);
			}),
			S.map((e, t) => {
				let n = t ? (P(t - 1) + P(t)) / 2 : A.left, r = t === S.length - 1 ? A.right : (P(t) + P(t + 1)) / 2;
				return /* @__PURE__ */ u("g", {
					...C.option(t, F(t).join(", ")),
					children: /* @__PURE__ */ u("rect", {
						x: n,
						width: r - n,
						y: M - 6,
						height: N - M + 12,
						fill: "transparent",
						onPointerMove: y ? L : void 0,
						onPointerLeave: () => y?.setHighlight(null)
					})
				}, t);
			}),
			I !== null && /* @__PURE__ */ d("g", {
				pointerEvents: "none",
				children: [/* @__PURE__ */ u("line", {
					x1: P(I),
					x2: P(I),
					y1: M,
					y2: N,
					stroke: "var(--text-secondary)",
					strokeDasharray: "3 4"
				}), /* @__PURE__ */ u(l, {
					plot: C,
					x: P(I),
					y: M,
					lines: F(I),
					colors: [void 0, ...b.map((e) => e.color)]
				})]
			})
		]
	});
}
//#endregion
export { f as SeriesChart };
