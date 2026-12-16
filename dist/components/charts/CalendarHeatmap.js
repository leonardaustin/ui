import { clamp as e } from "../../lib/math.js";
import { getPositiveValue as t, resolveChartColor as n } from "./chartUtils.js";
import { usePlot as r } from "./plot.js";
import { PlotEmpty as i, PlotTip as a } from "./PlotElements.js";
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
function d(e, n) {
	let r = /* @__PURE__ */ new Map(), i = Infinity, a = -Infinity;
	for (let n of e) {
		let e = Date.parse(n.date + "T00:00:00Z");
		!Number.isFinite(e) || new Date(e).toISOString().slice(0, 10) !== n.date || (r.set(e, (r.get(e) ?? 0) + t(n.value)), i = Math.min(i, e), a = Math.max(a, e));
	}
	if (!r.size) return [];
	let o = (new Date(i).getUTCDay() + 7 - n) % 7;
	return Array.from({ length: (a - i) / c + 1 }, (e, t) => {
		let n = i + t * c, a = new Date(n);
		return {
			date: a.toISOString().slice(0, 10),
			week: Math.floor((t + o) / 7),
			row: (t + o) % 7,
			month: a.getUTCMonth(),
			value: r.get(n) ?? 0
		};
	});
}
function f({ data: t, weekStartsOn: c = 1, color: f = "var(--green)", height: p = 160, valueFormatter: m = String, ...h }) {
	let g = d(t, c), _ = r(g, "Calendar heatmap", {
		...h,
		height: p
	}, {
		orientation: "grid",
		move(t, n, r) {
			let i = g[t].week;
			if (r === "vertical") return g[t + n]?.week === i ? t + n : t;
			let a = e(t + n * 7, 0, g.length - 1);
			return g[a].week === i + n ? a : t;
		}
	});
	if (!g.length) return /* @__PURE__ */ o("svg", {
		..._.svg,
		children: /* @__PURE__ */ o(i, {})
	});
	let v = g.at(-1).week + 1, y = g.reduce((e, t) => Math.max(e, t.value), 1), b = Math.max(1, _.width - 32) / v, x = (_.height - 24) / 7, S = Math.min(3, b * .18, x * .18), C = (e) => 31 + e * b, w = (e) => 22 + x * e, T = (e) => [g[e].date, m(g[e].value)], E = _.active, D = [], O = Array.from({ length: 7 }, () => []);
	g.forEach((e, t) => O[e.row].push(t));
	for (let e of g) {
		if (e.row !== 0 && e !== g[0]) continue;
		let t = D.at(-1);
		t && (t.month === e.month || (e.week - t.week) * b < 30) || C(e.week) + 21 <= _.width && D.push(e);
	}
	return /* @__PURE__ */ s("svg", {
		..._.svg,
		"aria-rowcount": 7,
		"aria-colcount": v,
		children: [
			/* @__PURE__ */ s("g", {
				fontSize: 10,
				fill: "var(--text-secondary)",
				"aria-hidden": "true",
				children: [D.map((e) => /* @__PURE__ */ o("text", {
					x: C(e.week),
					y: 13,
					children: u[e.month]
				}, e.week)), [
					0,
					2,
					4,
					6
				].map((e) => /* @__PURE__ */ o("text", {
					x: 0,
					y: w(e) + (x - S) / 2 + 3,
					children: l[(c + e) % 7]
				}, e))]
			}),
			O.map((e, t) => e.length > 0 && /* @__PURE__ */ o("g", {
				role: "row",
				"aria-rowindex": t + 1,
				children: e.map((e) => {
					let t = g[e];
					return /* @__PURE__ */ o("g", {
						"aria-colindex": t.week + 1,
						..._.option(e, T(e).join(", ")),
						children: /* @__PURE__ */ o("rect", {
							x: C(t.week),
							y: w(t.row),
							width: b - S,
							height: x - S,
							rx: Math.min(3, b * .18),
							fill: t.value ? n(f) : "var(--border)",
							fillOpacity: t.value ? .18 + .82 * t.value / y : 1,
							stroke: E === e ? "var(--text-primary)" : "none"
						})
					}, t.date);
				})
			}, t)),
			E !== null && /* @__PURE__ */ o(a, {
				plot: _,
				x: C(g[E].week) + b / 2,
				y: w(g[E].row) + x / 2,
				lines: T(E)
			})
		]
	});
}
//#endregion
export { f as CalendarHeatmap };
