import { formatCompactValue as e, getPositiveValue as t, resolveChartColor as n } from "./chartUtils.js";
import { fitText as r, usePlot as i } from "./plot.js";
import { PlotEmpty as a, PlotTip as o } from "./PlotElements.js";
import { jsx as s, jsxs as c } from "react/jsx-runtime";
//#region src/components/charts/FunnelChart.tsx
function l({ data: l, valueFormatter: u = e, ...d }) {
	let f = l.map((e) => ({
		...e,
		value: t(e.value)
	})), p = i(f, "Funnel chart", d, { orientation: "vertical" });
	if (!f.length) return /* @__PURE__ */ s("svg", {
		...p.svg,
		children: /* @__PURE__ */ s(a, {})
	});
	let { width: m, height: h, active: g } = p, _ = f.reduce((e, t) => Math.max(e, t.value), 0) || 1, v = h / f.length, y = Math.min(106, m * .28), b = m / 2, x = (e) => (b - y) * f[e].value / _, S = (e) => f[0].value ? (100 * f[e].value / f[0].value).toFixed(1) + "%" : "—", C = (e) => [f[e].label, u(f[e].value) + " · " + S(e)];
	return /* @__PURE__ */ c("svg", {
		...p.svg,
		children: [f.map((e, t) => {
			let i = t * v, a = x(t), o = x(Math.min(t + 1, f.length - 1)), l = i + v - Math.min(3, v * .1), d = i + v / 2;
			return /* @__PURE__ */ c("g", {
				...p.option(t, C(t).join(", ")),
				children: [
					/* @__PURE__ */ s("rect", {
						x: 0,
						y: i,
						width: m,
						height: v,
						fill: "transparent"
					}),
					/* @__PURE__ */ s("polygon", {
						points: `${b - a},${i} ${b + a},${i} ${b + o},${l} ${b - o},${l}`,
						fill: n(e.color),
						fillOpacity: g === t ? 1 : .9 - .5 * t / f.length
					}),
					v >= 14 && /* @__PURE__ */ c("g", {
						fontSize: 11,
						fill: "var(--text-primary)",
						children: [
							/* @__PURE__ */ s("text", {
								x: 1,
								y: d + 3,
								children: r(e.label, y - 7)
							}),
							/* @__PURE__ */ s("text", {
								x: m - 1,
								y: d + (v >= 30 ? -4 : 3),
								textAnchor: "end",
								fontWeight: 600,
								children: r(u(e.value), y - 7)
							}),
							v >= 30 && /* @__PURE__ */ s("text", {
								x: m - 1,
								y: d + 10,
								textAnchor: "end",
								fill: "var(--text-secondary)",
								fontSize: 10,
								children: S(t)
							})
						]
					})
				]
			}, t);
		}), g !== null && /* @__PURE__ */ s(o, {
			plot: p,
			x: b,
			y: (g + .5) * v,
			lines: C(g)
		})]
	});
}
//#endregion
export { l as FunnelChart };
