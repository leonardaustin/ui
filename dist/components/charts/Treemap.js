import { withSeriesColor as e } from "../../lib/seriesColors.js";
import { formatCompactValue as t } from "./chartUtils.js";
import { fitText as n, usePlot as r } from "./plot.js";
import { PlotTip as i } from "./PlotElements.js";
import { jsx as a, jsxs as o } from "react/jsx-runtime";
//#region src/components/charts/Treemap.tsx
function s(e, t, n) {
	if (e.length === 1) return [n];
	let r = e[0].value, i = 1;
	for (; i < e.length - 1 && r + e[i].value / 2 < t / 2;) r += e[i++].value;
	let a = n.width > n.height, o = a ? "width" : "height", c = a ? "x" : "y", l = n[o] * r / t;
	return [...s(e.slice(0, i), r, {
		...n,
		[o]: l
	}), ...s(e.slice(i), t - r, {
		...n,
		[o]: n[o] - l,
		[c]: n[c] + l
	})];
}
function c({ data: c, valueFormatter: l = t, ...u }) {
	let d = c.map(e).filter((e) => Number.isFinite(e.value) && e.value > 0).sort((e, t) => t.value - e.value), f = r(d, "Treemap", u);
	if (f.state) return f.state;
	let p = d.reduce((e, t) => e + t.value, 0), m = s(d, p, {
		x: 0,
		y: 0,
		width: f.width,
		height: f.height
	}), h = f.active, g = (e) => [d[e].label, l(d[e].value) + " · " + (d[e].value * 100 / p).toFixed(1) + "%"];
	return /* @__PURE__ */ o("svg", {
		...f.svg,
		children: [m.map(({ x: e, y: t, width: r, height: i }, s) => {
			let c = d[s], u = c.color;
			return /* @__PURE__ */ o("g", {
				...f.option(s, g(s).join(", ")),
				children: [
					/* @__PURE__ */ a("rect", {
						x: e + 1,
						y: t + 1,
						width: Math.max(0, r - 2),
						height: Math.max(0, i - 2),
						rx: 4,
						fill: u,
						fillOpacity: h === s ? .55 : .26,
						stroke: u,
						strokeOpacity: .65
					}),
					i >= 24 && r >= 50 && /* @__PURE__ */ a("text", {
						x: e + 9,
						y: t + 17,
						fill: "var(--text-primary)",
						fontWeight: 600,
						fontSize: 11,
						children: n(c.label, r - 20)
					}),
					i >= 41 && r >= 50 && /* @__PURE__ */ a("text", {
						x: e + 9,
						y: t + 33,
						fill: "var(--text-secondary)",
						fontSize: 11,
						children: n(l(c.value), r - 20)
					})
				]
			}, s);
		}), h !== null && /* @__PURE__ */ a(i, {
			plot: f,
			x: m[h].x + m[h].width / 2,
			y: m[h].y + m[h].height / 2,
			lines: g(h),
			colors: [d[h].color]
		})]
	});
}
//#endregion
export { c as Treemap };
