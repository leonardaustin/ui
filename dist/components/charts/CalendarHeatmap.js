import { resolveChartColor as e } from "../../lib/seriesColors.js";
import { clamp as t } from "../../lib/math.js";
import { checkChartTone as n, getPositiveValue as r } from "./chartUtils.js";
import { usePlot as i } from "./plot.js";
import { PlotTip as a } from "./PlotElements.js";
import { jsx as o, jsxs as s } from "react/jsx-runtime";
//#region src/components/charts/CalendarHeatmap.tsx
var c = 864e5, l = [
	"Sun",
	"Mon",
	"Tue",
	"Wed",
	"Thu",
	"Fri",
	"Sat"
], u = [
	"Jan",
	"Feb",
	"Mar",
	"Apr",
	"May",
	"Jun",
	"Jul",
	"Aug",
	"Sep",
	"Oct",
	"Nov",
	"Dec"
];
function d(e, t) {
	let n = /* @__PURE__ */ new Map(), i = Infinity, a = -Infinity;
	for (let t of e) {
		let e = Date.parse(t.date + "T00:00:00Z");
		!Number.isFinite(e) || new Date(e).toISOString().slice(0, 10) !== t.date || (n.set(e, (n.get(e) ?? 0) + r(t.value)), i = Math.min(i, e), a = Math.max(a, e));
	}
	if (!n.size) return [];
	let o = (new Date(i).getUTCDay() + 7 - t) % 7;
	return Array.from({ length: (a - i) / c + 1 }, (e, t) => {
		let r = i + t * c, a = new Date(r);
		return {
			date: a.toISOString().slice(0, 10),
			week: Math.floor((t + o) / 7),
			row: (t + o) % 7,
			month: a.getUTCMonth(),
			value: n.get(r) ?? 0
		};
	});
}
function f({ data: r, weekStartsOn: c = 1, tone: f, height: p = 160, valueFormatter: m = String, ...h }) {
	n("CalendarHeatmap", f);
	let g = d(r, c), _ = i(g, "CalendarHeatmap", {
		...h,
		height: p
	}, {
		orientation: "grid",
		move(e, n, r) {
			let i = g[e].week;
			if (r === "vertical") return g[e + n]?.week === i ? e + n : e;
			let a = t(e + n * 7, 0, g.length - 1);
			return g[a].week === i + n ? a : e;
		}
	});
	if (_.state) return _.state;
	let v = e({ tone: f }), y = g.at(-1).week + 1, b = g.reduce((e, t) => Math.max(e, t.value), 1), x = Math.max(1, _.width - 32) / y, S = (_.height - 24) / 7, C = Math.min(3, x * .18, S * .18), w = (e) => 31 + e * x, T = (e) => 22 + S * e, E = (e) => [g[e].date, m(g[e].value)], D = _.active, O = [], k = Array.from({ length: 7 }, () => []);
	g.forEach((e, t) => k[e.row].push(t));
	for (let e of g) {
		if (e.row !== 0 && e !== g[0]) continue;
		let t = O.at(-1);
		t && (t.month === e.month || (e.week - t.week) * x < 30) || w(e.week) + 21 <= _.width && O.push(e);
	}
	return /* @__PURE__ */ s("svg", {
		..._.svg,
		"aria-rowcount": 7,
		"aria-colcount": y,
		children: [
			/* @__PURE__ */ s("g", {
				fontSize: 10,
				fill: "var(--text-secondary)",
				"aria-hidden": "true",
				children: [O.map((e) => /* @__PURE__ */ o("text", {
					x: w(e.week),
					y: 13,
					children: u[e.month]
				}, e.week)), [
					0,
					2,
					4,
					6
				].map((e) => /* @__PURE__ */ o("text", {
					x: 0,
					y: T(e) + (S - C) / 2 + 3,
					children: l[(c + e) % 7]
				}, e))]
			}),
			k.map((e, t) => e.length > 0 && /* @__PURE__ */ o("g", {
				role: "row",
				"aria-rowindex": t + 1,
				children: e.map((e) => {
					let t = g[e];
					return /* @__PURE__ */ o("g", {
						"aria-colindex": t.week + 1,
						..._.option(e, E(e).join(", ")),
						children: /* @__PURE__ */ o("rect", {
							x: w(t.week),
							y: T(t.row),
							width: x - C,
							height: S - C,
							rx: Math.min(3, x * .18),
							fill: t.value ? v : "var(--border)",
							fillOpacity: t.value ? .18 + .82 * t.value / b : 1,
							stroke: D === e ? "var(--text-primary)" : "none"
						})
					}, t.date);
				})
			}, t)),
			D !== null && /* @__PURE__ */ o(a, {
				plot: _,
				x: w(g[D].week) + x / 2,
				y: T(g[D].row) + S / 2,
				lines: E(D),
				colors: [g[D].value ? v : "var(--border)"]
			})
		]
	});
}
//#endregion
export { f as CalendarHeatmap };
