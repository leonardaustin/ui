import { resolveChartColor as e } from "../../lib/seriesColors.js";
import { checkChartTone as t, formatCompactValue as n, getPositiveValue as r } from "./chartUtils.js";
import { fitText as i, usePlot as a } from "./plot.js";
import { PlotTip as o } from "./PlotElements.js";
import { jsx as s, jsxs as c } from "react/jsx-runtime";
//#region src/components/charts/FunnelChart.tsx
function l({ data: l, tone: u, valueFormatter: d = n, ...f }) {
	t("FunnelChart", u);
	let p = l.map((t) => ({
		...t,
		color: e({ tone: t.tone ?? u }),
		value: r(t.value)
	})), m = a(p, "FunnelChart", f, { orientation: "vertical" });
	if (m.state) return m.state;
	let { width: h, height: g, active: _ } = m, v = p.reduce((e, t) => Math.max(e, t.value), 0) || 1, y = g / p.length, b = Math.min(106, h * .28), x = h / 2, S = (e) => (x - b) * p[e].value / v, C = (e) => p[0].value ? (100 * p[e].value / p[0].value).toFixed(1) + "%" : "—", w = (e) => [p[e].label, d(p[e].value) + " · " + C(e)];
	return /* @__PURE__ */ c("svg", {
		...m.svg,
		children: [p.map((e, t) => {
			let n = t * y, r = S(t), a = S(Math.min(t + 1, p.length - 1)), o = n + y - Math.min(3, y * .1), l = n + y / 2;
			return /* @__PURE__ */ c("g", {
				...m.option(t, w(t).join(", ")),
				children: [
					/* @__PURE__ */ s("rect", {
						x: 0,
						y: n,
						width: h,
						height: y,
						fill: "transparent"
					}),
					/* @__PURE__ */ s("polygon", {
						points: `${x - r},${n} ${x + r},${n} ${x + a},${o} ${x - a},${o}`,
						fill: e.color,
						fillOpacity: _ === t ? 1 : .9 - .5 * t / p.length
					}),
					y >= 14 && /* @__PURE__ */ c("g", {
						fontSize: 11,
						fill: "var(--text-primary)",
						children: [
							/* @__PURE__ */ s("text", {
								x: 1,
								y: l + 3,
								children: i(e.label, b - 7)
							}),
							/* @__PURE__ */ s("text", {
								x: h - 1,
								y: l + (y >= 30 ? -4 : 3),
								textAnchor: "end",
								fontWeight: 600,
								children: i(d(e.value), b - 7)
							}),
							y >= 30 && /* @__PURE__ */ s("text", {
								x: h - 1,
								y: l + 10,
								textAnchor: "end",
								fill: "var(--text-secondary)",
								fontSize: 10,
								children: C(t)
							})
						]
					})
				]
			}, t);
		}), _ !== null && /* @__PURE__ */ s(o, {
			plot: m,
			x,
			y: (_ + .5) * y,
			lines: w(_),
			colors: [p[_].color]
		})]
	});
}
//#endregion
export { l as FunnelChart };
