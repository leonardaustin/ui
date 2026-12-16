import { formatCompactValue as e, resolveChartColor as t } from "./chartUtils.js";
import { fitText as n, palette as r, usePlot as i } from "./plot.js";
import { PlotEmpty as a, PlotTip as o } from "./PlotElements.js";
import { jsx as s, jsxs as c } from "react/jsx-runtime";
//#region src/components/charts/Treemap.tsx
function l(e, t, n) {
	if (e.length === 1) return [n];
	let r = e[0].value, i = 1;
	for (; i < e.length - 1 && r + e[i].value / 2 < t / 2;) r += e[i++].value;
	let a = n.width > n.height, o = a ? "width" : "height", s = a ? "x" : "y", c = n[o] * r / t;
	return [...l(e.slice(0, i), r, {
		...n,
		[o]: c
	}), ...l(e.slice(i), t - r, {
		...n,
		[o]: n[o] - c,
		[s]: n[s] + c
	})];
}
function u({ data: u, valueFormatter: d = e, ...f }) {
	let p = u.filter((e) => Number.isFinite(e.value) && e.value > 0).sort((e, t) => t.value - e.value), m = i(p, "Treemap", f);
	if (!p.length) return /* @__PURE__ */ s("svg", {
		...m.svg,
		children: /* @__PURE__ */ s(a, {})
	});
	let h = p.reduce((e, t) => e + t.value, 0), g = l(p, h, {
		x: 0,
		y: 0,
		width: m.width,
		height: m.height
	}), _ = m.active, v = (e) => [p[e].label, d(p[e].value) + " · " + (p[e].value * 100 / h).toFixed(1) + "%"];
	return /* @__PURE__ */ c("svg", {
		...m.svg,
		children: [g.map(({ x: e, y: i, width: a, height: o }, l) => {
			let u = p[l], f = t(u.color ?? r[l % r.length]);
			return /* @__PURE__ */ c("g", {
				...m.option(l, v(l).join(", ")),
				children: [
					/* @__PURE__ */ s("rect", {
						x: e + 1,
						y: i + 1,
						width: Math.max(0, a - 2),
						height: Math.max(0, o - 2),
						rx: 4,
						fill: f,
						fillOpacity: _ === l ? .55 : .26,
						stroke: f,
						strokeOpacity: .65
					}),
					o >= 24 && a >= 50 && /* @__PURE__ */ s("text", {
						x: e + 9,
						y: i + 17,
						fill: "var(--text-primary)",
						fontWeight: 600,
						fontSize: 11,
						children: n(u.label, a - 20)
					}),
					o >= 41 && a >= 50 && /* @__PURE__ */ s("text", {
						x: e + 9,
						y: i + 33,
						fill: "var(--text-secondary)",
						fontSize: 11,
						children: n(d(u.value), a - 20)
					})
				]
			}, l);
		}), _ !== null && /* @__PURE__ */ s(o, {
			plot: m,
			x: g[_].x + g[_].width / 2,
			y: g[_].y + g[_].height / 2,
			lines: v(_)
		})]
	});
}
//#endregion
export { u as Treemap };
