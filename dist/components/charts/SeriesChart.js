import { resolveChartColor as e } from "../../lib/seriesColors.js";
import { getPositiveValue as t } from "./chartUtils.js";
import { useChartLegend as n } from "./legend.js";
import { axes as r, extent as i, tickFormatter as a, ticks as o, usePlot as s } from "./plot.js";
import { PlotAxes as c, PlotTip as l } from "./PlotElements.js";
import { jsx as u, jsxs as d } from "react/jsx-runtime";
//#region src/components/charts/SeriesChart.tsx
function f({ data: f, series: p, valueFormatter: m, stacked: h = !1, startAtZero: g = !1, ..._ }) {
	let v = n(), y = p.map((t, n) => ({
		...t,
		color: v?.byKey.get(t.key)?.color ?? e(t, n)
	})).filter((e) => !v?.hidden.has(e.key)), b = (e) => e.length ? f.map((n) => {
		let r = 0, i = e.map(({ key: e }) => {
			let i = Number(n[e]), a = h ? t(i) : Number.isFinite(i) ? i : 0, o = r;
			return h && (r += a), {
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
	}) : [], x = b(y), S = s(x, h ? "StackedAreaChart" : "LineChart", _);
	if (S.state) return S.state;
	let [C, w] = i((v?.preserveDomain && v.filtered ? b(p) : x).flatMap((e) => e.points.map((e) => e.top)).concat(h || g ? [0] : [])), T = S.height < 125 ? 2 : 4, E = h || g && C >= 0 ? 0 : C, D = o(E, E === 0 && w >= T && Number.isInteger(w) ? Math.ceil(w / T) * T : w, T), O = m ?? String, k = r(S.width, S.height, x.map((e) => e.date), D, m ?? a(D)), { y: A, top: j, bottom: M } = k, N = (e) => k.x(x.length === 1 ? .5 : e / (x.length - 1)), P = (e) => [
		x[e].date,
		...y.map((t, n) => t.label + " · " + O(x[e].points[n].value)),
		...h ? ["Total · " + O(x[e].total)] : []
	], F = S.active;
	function I(e) {
		let t = e.currentTarget.getScreenCTM();
		if (!t || !v) return;
		let n = new DOMPoint(e.clientX, e.clientY).matrixTransform(t.inverse()), r = Math.max(0, Math.min(x.length - 1, (n.x - k.left) / (k.right - k.left) * (x.length - 1))), i = Math.floor(r), a = Math.ceil(r), o = 8, s = null;
		y.forEach((e, t) => {
			let c = x[i].points[t], l = x[a].points[t], u = A(c.top + (l.top - c.top) * (r - i)), d = A(c.base + (l.base - c.base) * (r - i)), f = Math.abs(u - n.y);
			(h ? n.y >= u && n.y <= d : f < o) && (o = f, s = e.key);
		}), v.setHighlight(s);
	}
	return /* @__PURE__ */ d("svg", {
		...S.svg,
		children: [
			/* @__PURE__ */ u(c, { scale: k }),
			y.map((e, t) => {
				let n = e.color, r = x.map((e, n) => [N(n), A(e.points[t].top)].join(",")), i = h ? x.map((e, n) => [N(n), A(e.points[t].base)].join(",")).reverse() : [];
				return /* @__PURE__ */ d("g", {
					className: "transition-opacity duration-[100ms]",
					opacity: v?.dimmed(e.key) ? .15 : e.opacity,
					"aria-hidden": "true",
					children: [
						h && /* @__PURE__ */ u("polygon", {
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
						(F !== null || x.length === 1) && /* @__PURE__ */ u("circle", {
							cx: N(F ?? 0),
							cy: A(x[F ?? 0].points[t].top),
							r: 4,
							fill: n,
							stroke: "var(--bg-card)",
							strokeWidth: 1.5
						})
					]
				}, e.key);
			}),
			x.map((e, t) => {
				let n = t ? (N(t - 1) + N(t)) / 2 : k.left, r = t === x.length - 1 ? k.right : (N(t) + N(t + 1)) / 2;
				return /* @__PURE__ */ u("g", {
					...S.option(t, P(t).join(", ")),
					children: /* @__PURE__ */ u("rect", {
						x: n,
						width: r - n,
						y: j - 6,
						height: M - j + 12,
						fill: "transparent",
						onPointerMove: v ? I : void 0,
						onPointerLeave: () => v?.setHighlight(null)
					})
				}, t);
			}),
			F !== null && /* @__PURE__ */ d("g", {
				pointerEvents: "none",
				children: [/* @__PURE__ */ u("line", {
					x1: N(F),
					x2: N(F),
					y1: j,
					y2: M,
					stroke: "var(--text-secondary)",
					strokeDasharray: "3 4"
				}), /* @__PURE__ */ u(l, {
					plot: S,
					x: N(F),
					y: j,
					lines: P(F),
					colors: [void 0, ...y.map((e) => e.color)]
				})]
			})
		]
	});
}
//#endregion
export { f as SeriesChart };
