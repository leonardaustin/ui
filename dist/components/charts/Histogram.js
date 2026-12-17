import { resolveChartColor as e } from "../../lib/seriesColors.js";
import { checkChartTone as t, formatCompactValue as n } from "./chartUtils.js";
import { axes as r, extent as i, tickFormatter as a, ticks as o, usePlot as s } from "./plot.js";
import { PlotAxes as c, PlotTip as l } from "./PlotElements.js";
import { jsx as u, jsxs as d } from "react/jsx-runtime";
//#region src/components/charts/Histogram.tsx
function f({ data: f, bins: p, tone: m, valueFormatter: h, ...g }) {
	t("Histogram", m);
	let _ = f.filter(Number.isFinite), [v, y] = i(_), b = _.length ? p && Number.isFinite(p) ? Math.max(1, Math.floor(p)) : Math.min(40, Math.ceil(Math.sqrt(_.length))) : 0, x = b ? o(v, y, b) : [], S = x.map(h ?? a(x)), C = Array.from({ length: b }, (e, t) => ({
		index: t,
		count: 0
	}));
	for (let e of _) {
		let t = Math.min(b - 1, Math.floor((e - v) / (y - v) * b));
		t + 1 < b && e >= x[t + 1] ? t++ : t > 0 && e < x[t] && t--, C[t].count++;
	}
	let w = s(C, "Histogram", g);
	if (w.state) return w.state;
	let T = e({ tone: m }), E = C.reduce((e, t) => Math.max(e, t.count), 0), D = Math.min(E, w.height < 125 ? 2 : 4), O = r(w.width, w.height, S, o(0, Math.ceil(E / D) * D, D), n), k = (O.right - O.left) / b, A = (e) => [`[${S[e]}, ${S[e + 1]}${e === b - 1 ? "]" : ")"}`, C[e].count + (C[e].count === 1 ? " observation" : " observations")], j = w.active;
	return /* @__PURE__ */ d("svg", {
		...w.svg,
		children: [
			/* @__PURE__ */ u(c, { scale: O }),
			C.map(({ index: e, count: t }) => /* @__PURE__ */ d("g", {
				...w.option(e, A(e).join(", ")),
				children: [/* @__PURE__ */ u("rect", {
					x: O.left + e * k,
					width: k,
					y: O.top,
					height: O.bottom - O.top,
					fill: "transparent"
				}), /* @__PURE__ */ u("rect", {
					x: O.left + e * k,
					width: k - Math.min(1, k * .1),
					y: O.y(t),
					height: O.bottom - O.y(t),
					fill: T,
					fillOpacity: j === e ? 1 : .75
				})]
			}, e)),
			j !== null && /* @__PURE__ */ u(l, {
				plot: w,
				x: O.left + (j + .5) * k,
				y: O.y(C[j].count),
				lines: A(j),
				colors: [T]
			})
		]
	});
}
//#endregion
export { f as Histogram };
