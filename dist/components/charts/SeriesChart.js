import { getPositiveValue as e, resolveChartColor as t } from "./chartUtils.js";
import { useChartLegend as n } from "./legend.js";
import { axes as r, extent as i, tickFormatter as a, ticks as o, usePlot as s } from "./plot.js";
import { PlotAxes as c, PlotEmpty as l, PlotTip as u } from "./PlotElements.js";
import { jsx as d, jsxs as f } from "react/jsx-runtime";
//#region src/components/charts/SeriesChart.tsx
function p({ data: p, series: m, valueFormatter: h, stacked: g = !1, startAtZero: _ = !1, ...v }) {
	let y = n(), b = m.filter((e) => !y?.hidden.has(e.key)), x = (t) => t.length ? p.map((n) => {
		let r = 0, i = t.map(({ key: t }) => {
			let i = Number(n[t]), a = g ? e(i) : Number.isFinite(i) ? i : 0, o = r;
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
	}) : [], S = x(b), C = s(S, g ? "Stacked area chart" : "Line chart", v);
	if (!S.length) return /* @__PURE__ */ d("svg", {
		...C.svg,
		children: /* @__PURE__ */ d(l, {})
	});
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
	return /* @__PURE__ */ f("svg", {
		...C.svg,
		children: [
			/* @__PURE__ */ d(c, { scale: A }),
			b.map((e, n) => {
				let r = t(e.color), i = S.map((e, t) => [P(t), j(e.points[n].top)].join(",")), a = g ? S.map((e, t) => [P(t), j(e.points[n].base)].join(",")).reverse() : [];
				return /* @__PURE__ */ f("g", {
					className: "transition-opacity duration-[100ms]",
					opacity: y?.dimmed(e.key) ? .15 : e.opacity,
					"aria-hidden": "true",
					children: [
						g && /* @__PURE__ */ d("polygon", {
							points: [...i, ...a].join(" "),
							fill: r,
							fillOpacity: .4
						}),
						/* @__PURE__ */ d("polyline", {
							points: i.join(" "),
							stroke: r,
							strokeWidth: 2,
							strokeLinejoin: "round",
							fill: "none"
						}),
						(I !== null || S.length === 1) && /* @__PURE__ */ d("circle", {
							cx: P(I ?? 0),
							cy: j(S[I ?? 0].points[n].top),
							r: 4,
							fill: r,
							stroke: "var(--bg-card)",
							strokeWidth: 1.5
						})
					]
				}, e.key);
			}),
			S.map((e, t) => {
				let n = t ? (P(t - 1) + P(t)) / 2 : A.left, r = t === S.length - 1 ? A.right : (P(t) + P(t + 1)) / 2;
				return /* @__PURE__ */ d("g", {
					...C.option(t, F(t).join(", ")),
					children: /* @__PURE__ */ d("rect", {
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
			I !== null && /* @__PURE__ */ f("g", {
				pointerEvents: "none",
				children: [/* @__PURE__ */ d("line", {
					x1: P(I),
					x2: P(I),
					y1: M,
					y2: N,
					stroke: "var(--text-secondary)",
					strokeDasharray: "3 4"
				}), /* @__PURE__ */ d(u, {
					plot: C,
					x: P(I),
					y: M,
					lines: F(I)
				})]
			})
		]
	});
}
//#endregion
export { p as SeriesChart };
